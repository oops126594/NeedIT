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
    title: locale === "ar" ? "الشروط والأحكام — NEEDIT" : "Terms & Conditions — NEEDIT",
    description:
      locale === "ar"
        ? "الشروط والأحكام المنظمة لاستخدام منصة وتطبيق NEEDIT للتوصيل الفوري في المملكة العربية السعودية."
        : "Terms and conditions governing the use of the NEEDIT quick-commerce platform in Saudi Arabia.",
  };
}

export default async function TermsPage({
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
        <span className="text-slate-900">{isAr ? "الشروط والأحكام" : "Terms & Conditions"}</span>
      </nav>

      {/* Header Banner */}
      <div className="mb-8 rounded-3xl bg-slate-900 p-6 text-white sm:p-10">
        <div className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
          {isAr ? "محدثة وفق الأنظمة السعودية (نوفمبر 2026)" : "Compliant with Saudi Law (Nov 2026)"}
        </div>
        <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
          {isAr ? "الشروط والأحكام وسياسة الخدمة" : "Terms of Service & User Agreement"}
        </h1>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          {isAr
            ? "يرجى قراءة هذه الشروط بعناية قبل استخدام منصة وتطبيق NEEDIT للتوصيل الفوري."
            : "Please read these terms carefully before using the NEEDIT quick-commerce platform."}
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
        {isAr ? (
          <>
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">١. مقدمة وتعريف بالمنصة</h2>
              <p>
                تطبيق ومنصة NEEDIT هي منصة تجارة إلكترونية فورية مسجلة في المملكة العربية السعودية بسجل تجاري رقم <strong>١٠١٠٨٩٢٣٤١</strong> ورقم ضريبي <strong>٣١٠٢٩٤٨١٩٢٠٠٠٠٣</strong>. تقدم المنصة خدمات التوصيل الفوري للطلبات اليومية والمستلزمات من المتاجر المحلية المعتمدة في الرياض خلال ١٥ إلى ٢٥ دقيقة.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٢. أهلية الاستخدام والتسجيل</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>يجب أن يكون لدى المستخدم رقم جوال سعودي مفعل (يبدأ بـ 05) لاستلام الطلبات وتأكيدها.</li>
                <li>يتحمل المستخدم المسؤولية الكاملة عن صحة ودقة عنوان التوصيل المحدد عبر الخريطة أو البحث.</li>
                <li>يلتزم المستخدم بالحفاظ على سرية حسابه وكلمة المرور وعدم مشاركتها مع أطراف ثالثة.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٣. الطلبات والتسعير وضريبة القيمة المضافة</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>جميع الأسعار المعروضة في المنصة تشمل ضريبة القيمة المضافة (١٥٪) وفق تعليمات هيئة الزكاة والضريبة والجمارك (ZATCA).</li>
                <li>يتم حساب رسوم التوصيل بناءً على المسافة ونوع الطلب، ويتم توضيحها للمستخدم قبل تأكيد الشراء.</li>
                <li>في حال نفاد أي منتج أثناء التجهيز، سيتم إخطار العميل فوراً وتعديل الفاتورة أو استرداد قيمته.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٤. الدفع وطرق السداد</h2>
              <p className="text-slate-600">
                تدعم المنصة الدفع الإلكتروني المعتمد عبر بوابة <strong>ميسر (Moyasar)</strong> المرخصة من البنك المركزي السعودي (SAMA)، وتشمل بطاقات مدى (Mada)، أبل باي (Apple Pay)، إس تي سي باي (STC Pay)، والبطاقات الائتمانية (Visa / MasterCard)، بالإضافة إلى خيار الدفع عند الاستلام (COD).
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٥. التوصيل ومسؤوليات المندوب</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>الهدف المعياري للتوصيل هو ١٥ إلى ٢٥ دقيقة في النطاق الجغرافي المغطى بمدينة الرياض.</li>
                <li>قد تتأثر أوقات التوصيل بالظروف الجوية القاسية، أو الذروة المرورية، أو الأحداث الوطنية الاستثنائية.</li>
                <li>يجب على العميل التواجد في الموقع المحدد والاستجابة لاتصالات المندوب عند الوصول.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٦. الإلغاء وحقوق المستهلك</h2>
              <p className="text-slate-600">
                يحق للعميل إلغاء الطلب مجاناً طالما أن الطلب في مرحلة &ldquo;قيد التجهيز&rdquo; ولم يتم استلامه من قبل مندوب التوصيل بعد. بعد استلام المندوب للطلب وبدء التوصيل، تخضع عمليات الإلغاء لـ <Link href="/returns" className="font-bold text-accent-text underline">سياسة الاسترجاع والاسترداد</Link>.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٧. القانون الواجب التطبيق وحل النزاعات</h2>
              <p className="text-slate-600">
                تخضع هذه الشروط وتفسر وفقاً للأنظمة واللوائح المعمول بها في المملكة العربية السعودية، وعلى رأسها نظام التجارة الإلكترونية ونظام حماية المستهلك. تختص المحاكم المختصة في مدينة الرياض بالنظر في أي نزاع ينشأ عن هذه الاتفاقية.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">1. Introduction & Company Overview</h2>
              <p>
                NEEDIT is a quick-commerce on-demand delivery platform registered in the Kingdom of Saudi Arabia under Commercial Registration <strong>1010892341</strong> and VAT Number <strong>310294819200003</strong>. NEEDIT connects customers with verified local neighborhood merchants in Riyadh for delivery within 15 to 25 minutes.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">2. Eligibility & Account Registration</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>Users must maintain an active Saudi mobile phone number (starting with 05) for order placement and verification.</li>
                <li>Users are responsible for providing accurate delivery addresses and location coordinates via the map picker.</li>
                <li>Users must safeguard their login credentials and not share them with unauthorized parties.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">3. Orders, Pricing & Value Added Tax (VAT)</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>All item prices displayed in the catalog include the statutory 15% Value Added Tax (VAT) mandated by ZATCA.</li>
                <li>Delivery fees and optional tips are calculated transparently and displayed prior to order confirmation.</li>
                <li>In case of an out-of-stock item discovered during packing, the item will be refunded immediately.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">4. Payments & Security</h2>
              <p className="text-slate-600">
                We accept secure digital payments processed by <strong>Moyasar</strong>, licensed by the Saudi Central Bank (SAMA). Supported methods include Mada, Apple Pay, STC Pay, Visa, MasterCard, and Cash on Delivery (COD).
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">5. Delivery & Courier Operations</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>Our standard delivery window is 15 to 25 minutes across active service zones in Riyadh.</li>
                <li>Delivery times may occasionally be extended due to adverse weather, extreme peak traffic, or national holidays.</li>
                <li>Customers must be present at the delivery location and answer courier calls upon arrival.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">6. Order Cancellation</h2>
              <p className="text-slate-600">
                Orders can be cancelled free of charge while in the &ldquo;Preparing&rdquo; phase before a courier has picked up the goods. Once a courier is in transit, requests are governed by our <Link href="/returns" className="font-bold text-accent-text underline">Return & Refund Policy</Link>.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">7. Governing Law & Jurisdiction</h2>
              <p className="text-slate-600">
                These Terms and Conditions are governed by and construed in accordance with the laws and regulations of the Kingdom of Saudi Arabia, including the Saudi E-Commerce Law. Any dispute arising under these terms shall be subject to the exclusive jurisdiction of the competent courts in Riyadh.
              </p>
            </section>
          </>
        )}
      </div>

      {/* Footer Contact Support CTA */}
      <div className="mt-10 rounded-2xl bg-slate-100 p-6 text-center">
        <h3 className="font-bold text-slate-900">
          {isAr ? "هل لديك استفسار بخصوص الشروط والأحكام؟" : "Have questions regarding our terms?"}
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          {isAr
            ? "فريق الدعم الفني وخدمة العملاء في الرياض متاح على مدار الساعة."
            : "Our Riyadh-based concierge support team is available 24/7."}
        </p>
        <Link
          href="/support"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
        >
          {isAr ? "تواصل مع الدعم" : "Contact Support"}
        </Link>
      </div>
    </div>
  );
}
