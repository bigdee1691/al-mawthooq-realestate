import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الشروط والأحكام | الموثوق للعقارات",
};

export default function TermsPage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-20">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            الشروط والأحكام
          </h1>
          <div className="accent-line" />
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <div className="space-y-8">
            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">
                شروط الاستخدام
              </h2>
              <p className="text-body text-dark-500 leading-relaxed">
                باستخدامك لموقع الموثوق للعقارات، فإنك توافق على الالتزام بهذه
                الشروط والأحكام. يرجى قراءتها بعناية قبل استخدام الموقع.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">
                المعلومات العقارية
              </h2>
              <p className="text-body text-dark-500 leading-relaxed">
                جميع المعلومات المعروضة على الموقع بما في ذلك الأسعار والمواصفات
                قابلة للتغيير دون إشعار مسبق. نسعى لتقديم معلومات دقيقة ومحدثة
                ولكن لا نضمن دقتها بشكل مطلق.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">
                حقوق الملكية الفكرية
              </h2>
              <p className="text-body text-dark-500 leading-relaxed">
                جميع المحتويات المعروضة على الموقع بما في ذلك النصوص والصور
                والتصاميم هي ملكية خاصة بالموثوق للعقارات ولا يجوز نسخها أو
                استخدامها دون إذن كتابي مسبق.
              </p>
            </div>

            <div>
              <h2 className="text-heading-2 font-bold text-dark mb-4">
                التواصل
              </h2>
              <p className="text-body text-dark-500 leading-relaxed">
                لأي استفسارات حول هذه الشروط، يرجى التواصل معنا على الرقم
                +968 9022 0221.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
