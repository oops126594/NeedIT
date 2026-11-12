import { randomUUID } from "node:crypto";
import type { PaymentStatus } from "@/lib/types";

const MOYASAR_API_BASE = "https://api.moyasar.com/v1";

export type CardInput = {
  name: string;
  number: string;
  month: string;
  year: string;
  cvc: string;
};

export type MoyasarPaymentSource = {
  type: string;
  company?: string;
  name?: string;
  number?: string;
  message?: string | null;
  transaction_url?: string;
};

export type MoyasarPaymentResponse = {
  id: string;
  status: "initiated" | "paid" | "failed" | "authorized" | "captured" | "refunded";
  amount: number; // in halalas
  fee: number; // in halalas
  currency: string;
  refunded: number;
  refunded_at: string | null;
  captured: number;
  captured_at: string | null;
  voided_at: string | null;
  description: string;
  amount_format: string;
  fee_format: string;
  refunded_format: string;
  captured_format: string;
  invoice_id: string | null;
  ip: string | null;
  callback_url: string | null;
  created_at: string;
  updated_at: string;
  source: MoyasarPaymentSource;
};

/**
 * Returns true if real Moyasar secret key is configured in environment
 */
export function isMoyasarConfigured(): boolean {
  return Boolean(process.env.MOYASAR_SECRET_KEY && process.env.MOYASAR_SECRET_KEY.trim().length > 5);
}

export function getMoyasarPublishableKey(): string {
  return process.env.NEXT_PUBLIC_MOYASAR_KEY || "pk_test_sample_mada_key";
}

/**
 * Saudi Mada BIN ranges detection
 * In Saudi Arabia, SAMA mandates that local debit cards are routed over the Mada network.
 */
const MADA_BINS = [
  "458838", "484783", "588845", "588846", "588847", "588848", "588849", "588850",
  "417633", "468540", "468541", "468542", "468543", "400861", "401757", "407197",
  "407395", "412565", "428671", "428672", "428673", "431361", "440647", "440795",
  "446404", "457865", "457997", "474491", "406996", "446393", "457998", "504300",
  "508160", "410621", "410685", "419593", "422817", "422818", "422819", "428331",
  "440533", "445564", "604906", "605141", "458456", "968208", "968211"
];

/**
 * Detects card brand (mada, visa, mastercard, applepay, stcpay) from PAN
 */
export function detectCardBrand(
  pan: string,
): "mada" | "visa" | "mastercard" | "applepay" | "stcpay" | "unknown" {
  const clean = pan.replace(/\D/g, "");
  if (!clean) return "unknown";

  // Check Saudi Mada prefix
  if (MADA_BINS.some((bin) => clean.startsWith(bin))) {
    return "mada";
  }

  // Common Visa
  if (clean.startsWith("4")) {
    return "visa";
  }

  // Mastercard
  const mc2 = Number(clean.slice(0, 2));
  const mc4 = Number(clean.slice(0, 4));
  if ((mc2 >= 51 && mc2 <= 55) || (mc4 >= 2221 && mc4 <= 2720)) {
    return "mastercard";
  }

  return "unknown";
}

/**
 * Calculate SAMA standard interchange & gateway fee in halalas
 * Mada: 1.0% + 100 Halalas (capped at 500 Halalas)
 * Visa/MC: 2.2% + 100 Halalas
 */
export function calculateMoyasarFee(amountHalalas: number, brand: string): number {
  if (brand === "mada") {
    const variable = Math.round(amountHalalas * 0.01);
    const fee = variable + 100;
    return Math.min(fee, 500); // Mada has SAMA fee cap
  }
  // Visa / Mastercard
  return Math.round(amountHalalas * 0.022) + 100;
}

/**
 * Process payment with Moyasar REST API
 * (or fallback to simulated Saudi Sandbox when no secret key is set)
 */
export async function processMoyasarPayment(input: {
  amountHalalas: number;
  orderId: string;
  description: string;
  callbackUrl: string;
  card?: CardInput;
  applePayToken?: string;
  stcPayMobile?: string;
  ip?: string;
}): Promise<{
  ok: boolean;
  payment?: MoyasarPaymentResponse;
  status: PaymentStatus;
  transactionUrl?: string;
  error?: string;
}> {
  const secretKey = process.env.MOYASAR_SECRET_KEY;

  // 1. Real Moyasar API call if configured
  if (secretKey && secretKey.trim().length > 5) {
    try {
      const authHeader = `Basic ${Buffer.from(`${secretKey}:`).toString("base64")}`;

      let sourcePayload: Record<string, unknown>;

      if (input.applePayToken) {
        sourcePayload = {
          type: "applepay",
          token: input.applePayToken,
        };
      } else if (input.stcPayMobile) {
        sourcePayload = {
          type: "stcpay",
          mobile: input.stcPayMobile,
        };
      } else if (input.card) {
        sourcePayload = {
          type: "creditcard",
          name: input.card.name,
          number: input.card.number.replace(/\D/g, ""),
          month: input.card.month,
          year: input.card.year.length === 2 ? `20${input.card.year}` : input.card.year,
          cvc: input.card.cvc,
        };
      } else {
        return { ok: false, status: "FAILED", error: "Missing payment source details" };
      }

      const res = await fetch(`${MOYASAR_API_BASE}/payments`, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: input.amountHalalas,
          currency: "SAR",
          description: input.description,
          callback_url: input.callbackUrl,
          source: sourcePayload,
        }),
      });

      const data = (await res.json()) as MoyasarPaymentResponse;

      if (!res.ok) {
        return {
          ok: false,
          status: "FAILED",
          error: ((data as unknown) as { message?: string })?.message || "Payment declined by issuing bank",
        };
      }

      // 3D Secure verification needed
      if (data.status === "initiated" && data.source?.transaction_url) {
        return {
          ok: true,
          payment: data,
          status: "PENDING",
          transactionUrl: data.source.transaction_url,
        };
      }

      if (data.status === "paid") {
        return {
          ok: true,
          payment: data,
          status: "PAID",
        };
      }

      return {
        ok: false,
        payment: data,
        status: "FAILED",
        error: data.source?.message || "Payment not approved",
      };
    } catch (err) {
      console.error("Moyasar API error:", err);
      return { ok: false, status: "FAILED", error: "Connection to Moyasar failed" };
    }
  }

  // 2. Realistic Saudi Sandbox Simulation (Zero-config local/test development)
  const pan = input.card?.number || "4588380000000001";
  const brand = input.applePayToken
    ? "applepay"
    : input.stcPayMobile
      ? "stcpay"
      : detectCardBrand(pan);

  const cardLast4 = pan.replace(/\D/g, "").slice(-4) || "0001";
  const paymentId = `pay_mock_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
  const fee = calculateMoyasarFee(input.amountHalalas, brand);

  const mockResponse: MoyasarPaymentResponse = {
    id: paymentId,
    status: "paid",
    amount: input.amountHalalas,
    fee,
    currency: "SAR",
    refunded: 0,
    refunded_at: null,
    captured: input.amountHalalas,
    captured_at: new Date().toISOString(),
    voided_at: null,
    description: input.description,
    amount_format: `${(input.amountHalalas / 100).toFixed(2)} SAR`,
    fee_format: `${(fee / 100).toFixed(2)} SAR`,
    refunded_format: "0.00 SAR",
    captured_format: `${(input.amountHalalas / 100).toFixed(2)} SAR`,
    invoice_id: null,
    ip: input.ip || "127.0.0.1",
    callback_url: input.callbackUrl,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    source: {
      type: input.applePayToken ? "applepay" : "creditcard",
      company: brand === "unknown" ? "mada" : brand,
      name: input.card?.name || "Tariq Al-Harbi",
      number: `•••• •••• •••• ${cardLast4}`,
      message: "Approved via SAMA Mada Switch",
    },
  };

  return {
    ok: true,
    payment: mockResponse,
    status: "PAID",
  };
}

/**
 * Verify a payment directly with Moyasar API
 */
export async function verifyMoyasarPayment(paymentId: string): Promise<MoyasarPaymentResponse | null> {
  const secretKey = process.env.MOYASAR_SECRET_KEY;

  if (secretKey && secretKey.trim().length > 5) {
    try {
      const authHeader = `Basic ${Buffer.from(`${secretKey}:`).toString("base64")}`;
      const res = await fetch(`${MOYASAR_API_BASE}/payments/${paymentId}`, {
        headers: { Authorization: authHeader },
      });
      if (res.ok) {
        return (await res.json()) as MoyasarPaymentResponse;
      }
    } catch {
      return null;
    }
  }

  // Simulated sandbox response for mock payments
  if (paymentId.startsWith("pay_mock_")) {
    return {
      id: paymentId,
      status: "paid",
      amount: 4500,
      fee: 145,
      currency: "SAR",
      refunded: 0,
      refunded_at: null,
      captured: 4500,
      captured_at: new Date().toISOString(),
      voided_at: null,
      description: "NeedIT Order",
      amount_format: "45.00 SAR",
      fee_format: "1.45 SAR",
      refunded_format: "0.00 SAR",
      captured_format: "45.00 SAR",
      invoice_id: null,
      ip: "127.0.0.1",
      callback_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      source: {
        type: "creditcard",
        company: "mada",
        name: "Verified Customer",
        number: "•••• •••• •••• 0001",
        message: "Approved",
      },
    };
  }

  return null;
}
