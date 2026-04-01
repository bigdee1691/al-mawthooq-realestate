import { ContactForm } from "@/components/ui/ContactForm";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/lib/utils";

export function ContactSection() {
  return (
    <section className="section-padding bg-offwhite" id="contact">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-heading-2 font-bold text-dark mb-2">
              تواصل معنا
            </h2>
            <div className="accent-line mb-4" />
            <p className="text-body text-dark-400 mb-8">
              أرسل لنا رسالتك وسيقوم فريقنا بالرد عليك في أقرب وقت ممكن
            </p>
            <ContactForm />
          </div>

          {/* Info & Map */}
          <div>
            {/* Map placeholder */}
            <div className="bg-dark-100 rounded-lg h-64 mb-8 flex items-center justify-center">
              <div className="text-center text-dark-300">
                <MapPin className="w-10 h-10 mx-auto mb-2" />
                <p className="text-body-sm">خريطة الموقع</p>
                <p className="text-caption">شارع الإزدهار، بوشر، مسقط</p>
              </div>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white rounded-lg p-5">
                <div className="w-12 h-12 bg-gold-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark mb-1">اتصل بنا</h4>
                  <div className="text-body-sm text-dark-400 space-y-1" dir="ltr">
                    <p>+968 9022 0221</p>
                    <p>+968 9909 0822</p>
                    <p>+968 9563 3995</p>
                  </div>
                </div>
              </div>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 bg-white rounded-lg p-5 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-whatsapp/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-whatsapp" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark mb-1">واتساب</h4>
                  <p className="text-body-sm text-dark-400">
                    تواصل معنا مباشرة عبر واتساب
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 bg-white rounded-lg p-5">
                <div className="w-12 h-12 bg-gold-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark mb-1">
                    البريد الإلكتروني
                  </h4>
                  <p className="text-body-sm text-dark-400">
                    info@trusted-re.om
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-white rounded-lg p-5">
                <div className="w-12 h-12 bg-gold-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-gold-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark mb-1">ساعات العمل</h4>
                  <p className="text-body-sm text-dark-400">
                    السبت - الخميس: 9:00 ص - 6:00 م
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
