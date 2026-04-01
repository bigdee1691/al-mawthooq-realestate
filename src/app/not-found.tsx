import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        {/* 404 Number */}
        <div className="text-[120px] md:text-[180px] font-extrabold text-dark-100 leading-none font-english select-none">
          404
        </div>

        <h1 className="text-heading-1 max-md:text-heading-2 font-bold text-dark mb-4 -mt-6">
          الصفحة غير موجودة
        </h1>
        <p className="text-body-lg text-dark-400 mb-8 max-w-md mx-auto">
          عذراً، الصفحة التي تبحث عنها غير موجودة. ربما تم نقلها أو حذفها.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/">
            <Button variant="primary" icon={<Home className="w-5 h-5" />}>
              العودة للرئيسية
            </Button>
          </Link>
          <Link href="/properties">
            <Button variant="outline" icon={<ArrowLeft className="w-5 h-5" />}>
              تصفح العقارات
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
