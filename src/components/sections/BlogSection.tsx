import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/data/mock";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Calendar, Clock, ArrowLeft } from "lucide-react";

export function BlogSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <SectionHeading
          title="آخر الأخبار والمقالات"
          subtitle="تابع أحدث أخبار السوق العقاري ونصائح الخبراء"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden group transition-all duration-300 hover:shadow-lg"
            >
              {/* Image */}
              <div className="aspect-[16/9] bg-gradient-to-br from-dark-100 to-dark-50 relative overflow-hidden">
                <div className="absolute top-3 start-3">
                  <Badge>{post.category}</Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-4 text-caption text-dark-300 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(post.createdAt).toLocaleDateString("ar-OM", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime} دقائق
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-heading-4 font-semibold text-dark mb-2 line-clamp-2 group-hover:text-gold-600 transition-colors">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-body-sm text-dark-400 line-clamp-2 mb-4">
                  {post.excerpt}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-body-sm font-medium text-gold-500 hover:text-gold-600 transition-colors group-hover:gap-3"
                >
                  اقرأ المزيد
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/blog">
            <Button variant="outline" icon={<ArrowLeft className="w-5 h-5" />}>
              جميع المقالات
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
