import { appOrigin, sendMail } from "@/lib/mail";
import { formatSar } from "@/lib/money";
import type { Offer } from "@/lib/offer-calendar";
import type { SavedCart, SavedOrder } from "@/lib/records";
import { readCatalog } from "@/lib/records";

function money(halalas: number): string {
  return formatSar(halalas, "en");
}

export async function sendOrderBill(order: SavedOrder): Promise<void> {
  if (!order.customerEmail) return;
  const lines = order.lines
    .map((line) => {
      const amount = money(line.priceHalalas * line.quantity);
      return `${line.quantity} × ${line.name.en} / ${line.name.ar} — ${amount}`;
    })
    .join("\n");
  const origin = appOrigin();
  const text = [
    "NEEDIT",
    `Bill / فاتورة ${order.id}`,
    "",
    lines,
    "",
    `Delivery / التوصيل: ${money(order.deliveryFeeHalalas)}`,
    `Total / الإجمالي: ${money(order.totalHalalas)}`,
    `Payment / الدفع: ${order.paymentMethod === "COD" ? "Cash on delivery / عند الاستلام" : `Card / بطاقة ${order.cardLast4 ?? ""}`}`,
    "",
    `${order.address.recipient}`,
    `${order.address.line}, ${order.address.district}`,
    "",
    `${origin}/ar/orders/${order.id}`,
    `${origin}/en/orders/${order.id}`,
  ].join("\n");
  await sendMail({
    to: order.customerEmail,
    subject: `NEEDIT bill ${order.id}`,
    text,
  });
}

export async function sendCartReminder(input: {
  email: string;
  name: string;
  cart: SavedCart;
}): Promise<void> {
  const catalog = await readCatalog();
  const lines = input.cart.lines
    .map((line) => {
      const product = catalog.products.find((item) => item.id === line.productId);
      if (!product) return `${line.quantity} × ${line.productId}`;
      return `${line.quantity} × ${product.name.en} / ${product.name.ar}`;
    })
    .join("\n");
  const origin = appOrigin();
  const text = [
    `Hi ${input.name},`,
    "Your cart is still waiting. / سلتك لسا تنتظرك.",
    "",
    lines,
    "",
    `${origin}/ar/cart`,
    `${origin}/en/cart`,
  ].join("\n");
  await sendMail({
    to: input.email,
    subject: "NEEDIT — your cart is still here / سلتك لسا هنا",
    text,
  });
}

export async function sendOfferMail(input: { email: string; offer: Offer }): Promise<void> {
  const origin = appOrigin();
  const path = input.offer.href.startsWith("/") ? input.offer.href : `/${input.offer.href}`;
  const text = [
    input.offer.title.ar,
    input.offer.body.ar,
    "",
    input.offer.title.en,
    input.offer.body.en,
    "",
    `${origin}/ar${path}`,
    `${origin}/en${path}`,
  ].join("\n");
  await sendMail({
    to: input.email,
    subject: `NEEDIT — ${input.offer.title.ar}`,
    text,
  });
}

export async function sendPasswordReset(input: { email: string; name: string; locale: "ar" | "en"; token: string }): Promise<boolean> {
  const origin = appOrigin();
  const link = `${origin}/${input.locale}/reset-password?token=${encodeURIComponent(input.token)}`;
  const isAr = input.locale === "ar";
  const text =
    isAr
      ? `مرحباً ${input.name}\nلإعادة تعيين كلمة المرور الخاصة بحسابك في NEEDIT، افتح الرابط التالي خلال 30 دقيقة:\n${link}\n\nإذا لم تطلب هذا التغيير، يمكنك تجاهل هذه الرسالة بأمان.`
      : `Hi ${input.name},\nTo reset your NEEDIT account password, click the link below within 30 minutes:\n${link}\n\nIf you did not request this, you can safely ignore this email.`;

  const html = isAr
    ? `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>إعادة تعيين كلمة المرور</title>
</head>
<body style="margin: 0; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
    <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 28px 24px; text-align: center;">
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: 1px;">NEEDIT</h1>
      <p style="margin: 4px 0 0 0; color: #a7f3d0; font-size: 13px;">توصيل فوري وخدمات موثوقة</p>
    </div>
    <div style="padding: 32px 28px;">
      <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #0f172a;">مرحباً ${input.name}،</h2>
      <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #475569;">
        تلقينا طلباً لإعادة تعيين كلمة المرور الخاصة بحسابك على <strong>NEEDIT</strong>. اضغط على الزر أدناه لاختيار كلمة مرور جديدة (الرابط صالح لمدة 30 دقيقة):
      </p>
      <div style="text-align: center; margin: 28px 0;">
        <a href="${link}" style="display: inline-block; background: #059669; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 15px; box-shadow: 0 2px 6px rgba(5,150,105,0.3);">إعادة تعيين كلمة المرور</a>
      </div>
      <p style="margin: 24px 0 8px 0; font-size: 12px; color: #64748b; line-height: 1.5;">
        إذا كان الزر لا يعمل، يمكنك نسخ ولصق الرابط التالي في متصفحك:
      </p>
      <p style="margin: 0 0 24px 0; font-size: 12px; word-break: break-all; color: #059669;">
        <a href="${link}" style="color: #059669; text-decoration: underline;">${link}</a>
      </p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
      <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
        إذا لم تكن أنت من طلب إعادة التعيين، يمكنك تجاهل هذا البريد الإلكتروني بأمان. كلمة مرورك الحالية ستبقى آمنة وغير متغيرة.
      </p>
    </div>
  </div>
</body>
</html>`
    : `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password</title>
</head>
<body style="margin: 0; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f8fafc; color: #1e293b;">
  <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
    <div style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 28px 24px; text-align: center;">
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: 1px;">NEEDIT</h1>
      <p style="margin: 4px 0 0 0; color: #a7f3d0; font-size: 13px;">Instant Delivery & Reliable Services</p>
    </div>
    <div style="padding: 32px 28px;">
      <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #0f172a;">Hi ${input.name},</h2>
      <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #475569;">
        We received a request to reset the password for your <strong>NEEDIT</strong> account. Click the button below to choose a new password (valid for 30 minutes):
      </p>
      <div style="text-align: center; margin: 28px 0;">
        <a href="${link}" style="display: inline-block; background: #059669; color: #ffffff; text-decoration: none; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 15px; box-shadow: 0 2px 6px rgba(5,150,105,0.3);">Reset Password</a>
      </div>
      <p style="margin: 24px 0 8px 0; font-size: 12px; color: #64748b; line-height: 1.5;">
        If the button above does not work, copy and paste this link into your browser:
      </p>
      <p style="margin: 0 0 24px 0; font-size: 12px; word-break: break-all; color: #059669;">
        <a href="${link}" style="color: #059669; text-decoration: underline;">${link}</a>
      </p>
      <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
      <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
        If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.
      </p>
    </div>
  </div>
</body>
</html>`;

  return sendMail({
    to: input.email,
    subject: isAr ? "NEEDIT — إعادة تعيين كلمة المرور" : "NEEDIT — Reset Your Password",
    text,
    html,
  });
}
