import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/mock";
import { Badge } from "@/components/ui/Badge";
import { Calendar, Clock, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "المدونة | الموثوق للعقارات",
  description: "آخر أخبار السوق العقاري العُماني ونصائح الخبراء",
};

export default function BlogPage() {
  return (
    <>
      <section className="bg-dark py-16 md:py-24">
        <div className="container-custom">
          <h1 className="text-display max-md:text-heading-1 font-bold text-white mb-4">
            المدونة
          </h1>
          <div className="accent-line mb-6" />
          <p className="text-body-lg text-white/70">
            آخر الأخبار والمقالات ونصائح الخبراء في عالم العقارات
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-dark-100 to-dark-50 relative">
                  <div className="absolute top-3 start-3">
                    <Badge>{post.category}</Badge>
                  </div>
                </div>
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
                    <h2 className="text-heading-4 font-semibold text-dark mb-2 line-clamp-2 group-hover:text-gold-600 transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-body-sm text-dark-400 line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-body-sm font-medium text-gold-500 hover:text-gold-600 transition-colors"
                  >
                    اقرأ المزيد
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
