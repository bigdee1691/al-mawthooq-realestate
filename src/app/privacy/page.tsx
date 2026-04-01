import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | الموثوق للعقارات",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-20">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            سياسة الخصوصية
          </h1>
          <div className="accent-line" />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <div className="prose prose-lg max-w-none space-y-8">
            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">مقدمة</h2>
              <p className="text-body text-dark-500 leading-relaxed">
                نحن في الموثوق للعقارات نلتزم بحماية خصوصية زوار موقعنا وعملائنا.
                توضح هذه السياسة كيفية جمع واستخدام وحماية المعلومات الشخصية.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">المعلومات التي نجمعها</h2>
              <p className="text-body text-dark-500 leading-relaxed">
                نقوم بجمع المعلومات التي تقدمها لنا طوعياً عند التواصل معنا أو
                استخدام خدماتنا، بما في ذلك الاسم ورقم الهاتف والبريد الإلكتروني.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">كيف نستخدم معلوماتك</h2>
              <p className="text-body text-dark-500 leading-relaxed">
                نستخدم معلوماتك للتواصل معك بشأن استفساراتك العقارية، وتقديم
                خدماتنا بشكل أفضل، وإرسال تحديثات عن العقارات المناسبة لاهتماماتك.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">حماية المعلومات</h2>
              <p className="text-body text-dark-500 leading-relaxed">
                نتخذ جميع التدابير الأمنية اللازمة لحماية معلوماتك الشخصية من
                الوصول غير المصرح به أو التعديل أو الإفشاء.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">التواصل</h2>
              <p className="text-body text-dark-500 leading-relaxed">
                إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا على
                الرقم +968 9022 0221 أو عبر البريد الإلكتروني info@trusted-re.om.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
