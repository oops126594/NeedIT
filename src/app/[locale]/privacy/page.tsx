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
    title: locale === "ar" ? "سياسة الخصوصية — NEEDIT" : "Privacy Policy — NEEDIT",
    description:
      locale === "ar"
        ? "سياسة الخصوصية وحماية البيانات الشخصية المعتمدة في منصة NEEDIT وفق نظام حماية البيانات الشخصية السعودي (PDPL)."
        : "Privacy and personal data protection policy for NEEDIT compliant with Saudi PDPL regulations.",
  };
}

export default async function PrivacyPage({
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
        <span className="text-slate-900">{isAr ? "سياسة الخصوصية" : "Privacy Policy"}</span>
      </nav>

      {/* Header Banner */}
      <div className="mb-8 rounded-3xl bg-slate-900 p-6 text-white sm:p-10">
        <div className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
          {isAr ? "متوافق مع نظام حماية البيانات الشخصية السعودي (PDPL)" : "Compliant with Saudi PDPL Regulations"}
        </div>
        <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">
          {isAr ? "سياسة الخصوصية وحماية البيانات" : "Privacy & Personal Data Protection"}
        </h1>
        <p className="mt-2 text-sm text-slate-300 sm:text-base">
          {isAr
            ? "نحن نلتزم بحماية خصوصيتك وبياناتك الشخصية بأعلى معايير الأمان والتشفير."
            : "We are committed to safeguarding your privacy and personal data with enterprise-grade security."}
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
        {isAr ? (
          <>
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">١. التزامنا بحماية البيانات (سدايا / PDPL)</h2>
              <p>
                تلتزم منصة وتطبيق NEEDIT التزاماً كاملاً بأحكام <strong>نظام حماية البيانات الشخصية السعودي (PDPL)</strong> الصادر بالمرسوم الملكي ولوائحه التنفيذية المعتمدة من الهيئة السعودية للبيانات والذكاء الاصطناعي (سدايا - SDAIA). نضمن معالجة بياناتك بشفافية وأمان وللأغراض المحددة فقط.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٢. البيانات التي نجمعها</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li><strong>بيانات الحساب:</strong> الاسم، عنوان البريد الإلكتروني، ورقم الجوال السعودي.</li>
                <li><strong>بيانات التوصيل والعناوين:</strong> الحي، الشارع، وإحداثيات الموقع الجغرافي (GPS) الدقيقة لضمان التوصيل السريع.</li>
                <li><strong>سجل الطلبات والتفضيلات:</strong> المنتجات المشتراة، الفواتير، ومتاجر الحي المفضلة.</li>
                <li><strong>بيانات الدفع:</strong> تتم معالجة بيانات البطاقات عبر بوابات دفع مرخصة (Moyasar)، ولا نقوم إطلاقاً بتخزين أرقام البطاقات الكاملة أو رمز الأمان (CVV) على خوادمنا.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٣. كيف نستخدم بياناتك الشخصية</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>معالجة وتنفيذ طلباتك وتوجيه مندوب التوصيل إلى موقعك بأسرع مسار ممكن.</li>
                <li>إرسال التحديثات والإشعارات اللحظية حول حالة الطلب وموقع المندوب عبر الخريطة.</li>
                <li>إصدار الفواتير الضريبية الإلكترونية المتوافقة مع متطلبات هيئة الزكاة والضريبة والجمارك (ZATCA).</li>
                <li>تحسين أداء وسرعة التطبيق وتقديم عروض مخصصة لأحيائك المفضلة في الرياض.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٤. مشاركة البيانات مع أطراف ثالثة</h2>
              <p className="text-slate-600">
                نحن لا نبيع أو نؤجر بياناتك الشخصية لأي جهة تجارية. تتم مشاركة البيانات الضرورية فقط على النحو التالي:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                <li><strong>مندوب التوصيل:</strong> يتم تزويده بالاسم، الحي، الموقع الجغرافي، ورقم الجوال أثناء مدة تنفيذ الطلب فقط للتواصل عند الوصول.</li>
                <li><strong>بوابات الدفع الإلكتروني:</strong> معالجة المعاملات المالية المشفرة عبر شبكة مدى وساما (Moyasar).</li>
                <li><strong>الجهات النظامية:</strong> في حال وجود طلب رسمي من جهة قضائية أو حكومية مختصة وفق الأنظمة السعودية.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٥. حقوق المستخدم بموجب نظام حماية البيانات</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li><strong>حق الوصول:</strong> حقك في معرفة كافة البيانات المسجلة عنك واستخراج نسخة منها.</li>
                <li><strong>حق التصحيح:</strong> حقك في تحديث أو تعديل أي بيانات غير دقيقة من خلال صفحة &ldquo;حسابي&rdquo;.</li>
                <li><strong>حق الإتلاف والمحو:</strong> حقك في طلب حذف حسابك وبياناتك الشخصية بشكل نهائي عند انتهاء حاجتك للخدمة.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">٦. التواصل ومسؤول حماية البيانات</h2>
              <p className="text-slate-600">
                لممارسة أي من حقوقك أو لتقديم استفسار بخصوص سياسة الخصوصية، يمكنك التواصل مع فريق حماية البيانات عبر صفحة <Link href="/support" className="font-bold text-accent-text underline">الدعم الفني</Link> أو عبر البريد الإلكتروني المخصص: <strong>privacy@needit.sa</strong>.
              </p>
            </section>
          </>
        ) : (
          <>
            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">1. Commitment to Saudi PDPL & SDAIA</h2>
              <p>
                NEEDIT strictly adheres to the provisions of the <strong>Saudi Personal Data Protection Law (PDPL)</strong> enacted by Royal Decree and regulated by the Saudi Data and AI Authority (SDAIA). We ensure that all personal information is processed lawfully, transparently, and solely for specified commercial purposes.
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">2. Personal Data We Collect</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li><strong>Account Credentials:</strong> Name, verified Saudi mobile number, and email address.</li>
                <li><strong>Delivery Addresses:</strong> City, district, street, and precise GPS coordinates captured via map selection for hyper-accurate dispatch.</li>
                <li><strong>Order History:</strong> Product purchases, order values, and preferred local stores.</li>
                <li><strong>Payment Data:</strong> All card details are handled via PCI-DSS certified payment processors (Moyasar). We never store full card numbers or security CVV codes on our servers.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">3. Purpose of Processing</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li>Routing orders to the nearest neighborhood dark store and dispatching courier riders within 15-25 minutes.</li>
                <li>Transmitting real-time tracking updates, SMS confirmations, and digital receipts.</li>
                <li>Generating tax-compliant e-invoices satisfying ZATCA regulatory standards.</li>
                <li>Preventing fraudulent orders and enhancing app performance.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">4. Sharing with Third Parties</h2>
              <p className="text-slate-600">
                We never monetize or sell personal customer records. Minimal operational sharing occurs only with:
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                <li><strong>Active Courier:</strong> Receiving recipient name, delivery coordinates, and contact phone solely during delivery execution.</li>
                <li><strong>Payment Gateways:</strong> Transmitting tokenized payment amounts through SAMA-regulated rails.</li>
                <li><strong>Regulatory Authorities:</strong> Where compelled by valid legal process in the Kingdom of Saudi Arabia.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">5. Your Legal Rights Under PDPL</h2>
              <ul className="list-inside list-disc space-y-2 text-slate-600">
                <li><strong>Right to Access:</strong> Inspect what data is held about your account.</li>
                <li><strong>Right to Rectification:</strong> Edit and correct incomplete or outdated details in the Account dashboard.</li>
                <li><strong>Right to Erasure:</strong> Request permanent destruction of your personal profile and data upon service cessation.</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h2 className="mb-3 text-lg font-black text-slate-900">6. Data Protection Officer & Inquiries</h2>
              <p className="text-slate-600">
                To exercise any privacy rights or file a data inquiry, contact our Data Protection desk via the <Link href="/support" className="font-bold text-accent-text underline">Help Center</Link> or email: <strong>privacy@needit.sa</strong>.
              </p>
            </section>
          </>
        )}
      </div>

      {/* Footer Contact Support CTA */}
      <div className="mt-10 rounded-2xl bg-slate-100 p-6 text-center">
        <h3 className="font-bold text-slate-900">
          {isAr ? "هل ترغب في تعديل أو حذف بياناتك؟" : "Want to review or update your data?"}
        </h3>
        <p className="mt-1 text-xs text-slate-600">
          {isAr
            ? "يمكنك إدارة بياناتك بكل سهولة من صفحة حسابك أو التواصل مع فريقنا مباشرة."
            : "Manage your details directly in your account or get in touch with our privacy desk."}
        </p>
        <Link
          href="/account"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800"
        >
          {isAr ? "إدارة الحساب" : "Manage Account"}
        </Link>
      </div>
    </div>
  );
}
