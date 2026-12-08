import type { OrderStatus, PaymentMethod, PaymentStatus } from "@/lib/types";

// Future bank transfers must add a verified business account and reconciliation workflow first.
export const ENABLED_PAYMENT_METHODS = ["COD"] as const;

export type PaymentSummaryOrder = {
  paymentMethod?: PaymentMethod;
  paymentStatus?: PaymentStatus;
  status: OrderStatus;
  totalHalalas: number;
};

export function summarizeCod(orders: PaymentSummaryOrder[]) {
  return orders.reduce((totals, order) => {
    if (order.paymentMethod !== "COD") return totals;
    if (order.paymentStatus === "PAID") totals.collectedHalalas += order.totalHalalas;
    else if ((!order.paymentStatus || order.paymentStatus === "PENDING") &&
      !["CANCELLED", "REJECTED", "FAILED"].includes(order.status)) totals.outstandingHalalas += order.totalHalalas;
    return totals;
  }, { collectedHalalas: 0, outstandingHalalas: 0 });
}
