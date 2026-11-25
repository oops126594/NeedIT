import { resolveLocale } from "@/lib/locale";
import type { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = (await resolveLocale(params)) as "ar" | "en";
  return {
    title: locale === "ar" ? "سياسة الاسترجاع والاسترداد — NEEDIT" : "Return & Refund Policy — NEEDIT",
    description:
      locale === "ar"
        ? "سياسة وضوابط استرجاع المنتجات واسترداد المبالغ المالية المعتمدة في تطبيق NEEDIT وفق نظام التجارة الإلكترونية السعودي."
        : "Rules and terms for item returns, replacements, and refunds under Saudi e-commerce regulations on NEEDIT.",
  };
}

export default async function ReturnsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = (await resolveLocale(params)) as "ar" | "en";
  const isAr = locale === "ar";

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          {isAr ? "الرئيسية" : "Home"}
        </Link>
        <span>/</span>
        <span className="text-slate-900">{isAr ? "سياسة الاسترجاع والاسترداد" : "Return & Refund Policy"}</span>
      </nav>

      {/* Header Banner */}
      <div className="mb-8 rounded-3xl bg-slate-900 p-6 text-white sm:p-10">
        <div className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
          {isAr ? "وفق دليل حماية المستهلك بوزارة التجارة" : "Compliant with Ministry of Commerce Standards"}
        </div>
        <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
          {isAr ? "سياسة الاسترجاع، الاستبدال والاسترداد" : "Returns, Replacements & Refunds"}
        </h1>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          {isAr
            ? "ضمان حقك وتجربة تسوق سريعة وموثوقة هي أولويتنا في كل طلب في الرياض."
            : "Your consumer rights and seamless satisfaction are our core commitment across Riyadh."}
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
        {isAr ? (
          <>
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">١. فحص الطلب عند الاستلام</h2>
              <p>
                نظراً لكون NEEDIT منصة توصيل سريع (١٥ إلى ٢٥ دقيقة)، نشجع جميع العملاء على التحقق من سلامة الطلب ومطابقة المنتجات فور استلامها من مندوب التوصيل. في حال وجود أي منتج تالف أو غير مطابق، يحق للعميل رفض استلام المنتج المحدد فوراً وإعادته مع المندوب دون أي رسوم إضافية.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٢. المنتجات القابلة للاسترجاع (٧ أيام)</h2>
              <p className="text-slate-600">
                يحق للعميل استرجاع أو استبدال السلع غير الاستهلاكية وغير القابلة للتلف خلال <strong>٧ أيام</strong> من تاريخ الاستلام، بشرط:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                <li>أن تكون السلعة في حالتها الأصلية وبغلفتها الكاملة دون فتح أو استخدام.</li>
                <li>توفر الفاتورة الإلكترونية الصادرة للطلب في سجل طلباتك بالتطبيق.</li>
                <li>تشمل هذه الفئة: كابلات وإلكترونيات التقنية غير المفتوحة، الأدوات والمستلزمات المكتبية، حقائب وإكسسوارات السفر، وغيرها.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٣. الاستثناءات غير القابلة للاسترجاع</h2>
              <p className="text-slate-600">
                وفقاً للائحة نظام التجارة الإلكترونية السعودي، لا يمكن استرجاع السلع التالية إلا في حالة وجود عيب مصنعي أو تلف مثبت وقت الاستلام:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                <li><strong>الأغذية الطازجة والمخبوزات والمشروبات:</strong> نظراً لقصر مدة صلاحيتها وحساسية تخزينها.</li>
                <li><strong>منتجات العناية بالطفل والصحة والجمال:</strong> حليب الأطفال، اللهايات، مستحضرات التجميل المفتوحة، والأدوية الطبية (لدواعي الصحة والسلامة العامة).</li>
                <li><strong>المنتجات المفتوحة أو المستخدمة أو منزوعة الملصقات.</strong></li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٤. آلية استرداد المبالغ المالية (Refunds)</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li><strong>الدفع الإلكتروني (مدى / Apple Pay / Visa / MC):</strong> يتم إرجاع المبلغ تلقائياً إلى نفس البطاقة المستخدمة خلال ٣ إلى ٥ أيام عمل، تبعاً لسياسة البنك المصدر للبطاقة.</li>
                <li><strong>الدفع عند الاستلام (COD):</strong> يتم استرداد المبلغ كرصيد فوري في محفظة العميل لاستخدامه في الطلبات القادمة، أو عبر حوالة مصرفية لحساب العميل البنكي في بنك سعودي.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٥. كيف ترفع طلب استرجاع أو بلاغ؟</h2>
              <p className="text-slate-600">
                يمكنك رفع طلب استرجاع بكل سهولة عبر الخطوات التالية:
              </p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-slate-600">
                <li>افتح صفحة <Link href="/orders" className="font-bold text-accent-text underline">طلباتي</Link> وحدد الطلب المعني.</li>
                <li>اضغط على &ldquo;طلب مساعدة / إبلاغ عن مشكلة&rdquo;.</li>
                <li>أرفق صورة واضحة للمنتج المتضرر أو التالف ووصفاً مختصراً للمشكلة.</li>
                <li>سيقوم فريق خدمة العملاء بالتواصل معك ومعالجة طلبك خلال أقل من ساعة.</li>
              </ol>
            </section>
          </>
        ) : (
          <>
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">1. On-Delivery Inspection</h2>
              <p>
                Because NEEDIT is a rapid 15–25 minute quick-commerce delivery service, we encourage customers to inspect parcels upon courier handoff. If an item arrives damaged, defective, or incorrect, you may refuse it on the spot with the courier at zero extra cost.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">2. Returnable Products (7-Day Window)</h2>
              <p className="text-slate-600">
                Non-perishable merchandise can be returned or exchanged within <strong>7 days</strong> from receipt, provided:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                <li>The item remains unopened, unused, in its original packaging with all seals intact.</li>
                <li>An order e-receipt is verified in your account order history.</li>
                <li>Applies to tech accessories, packaged stationery, tools, luggage accessories, and hardware.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">3. Non-Returnable Exceptions</h2>
              <p className="text-slate-600">
                In compliance with the Saudi E-Commerce Law and hygiene standards, the following categories are strictly non-returnable unless defective upon delivery:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                <li><strong>Fresh Groceries, Bakery & Perishables:</strong> Meat, dairy, produce, juices, and hot baked goods.</li>
                <li><strong>Baby & Personal Hygiene Essentials:</strong> Baby formula, pacifiers, opened lotions, cosmetics, and pharmacy items.</li>
                <li><strong>Opened, used, or unsealed goods.</strong></li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">4. Refund Processing Timelines</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li><strong>Digital Payments (Mada / Apple Pay / Visa / MC):</strong> Refunds are reversed to the original payment source within 3 to 5 business days, per bank processing schedules.</li>
                <li><strong>Cash on Delivery (COD):</strong> Reimbursed as instant store wallet credit or via domestic Saudi IBAN bank transfer.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">5. How to File a Return or Report</h2>
              <p className="text-slate-600">
                Submit an inquiry directly through your order tracking portal:
              </p>
              <ol className="mt-2 list-inside list-decimal space-y-1 text-slate-600">
                <li>Navigate to <Link href="/orders" className="font-bold text-accent-text underline">My Orders</Link> and select the relevant order.</li>
                <li>Click &ldquo;Need Help / Report an Issue&rdquo;.</li>
                <li>Attach a photo of the damaged or mismatched item with a brief description.</li>
                <li>Our Riyadh support desk will resolve your claim within 60 minutes.</li>
              </ol>
            </section>
          </>
        )}
      </div>

      {/* Footer Contact Support CTA */}
      <div className="mt-10 rounded-2xl bg-slate-100 p-6 text-center">
        <h3 className="font-bold text-slate-900">
          {isAr ? "تحتاج مساعدة بشأن طلبك الأخير؟" : "Need help with a recent order?"}
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          {isAr
            ? "تواصل مع فريق الدعم الفني لحل أي مشكلة في أسرع وقت."
            : "Reach our concierge team to resolve any order issue right away."}
        </p>
        <Link
          href="/support"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
        >
          {isAr ? "مركز المساعدة والدعم" : "Help Center"}
        </Link>
      </div>
    </div>
  );
}
