import { getPublishedPosts } from "@/lib/notion";
import Link from "next/link";
import Image from "next/image";

export const revalidate = 300; // re-check Notion every 5 minutes

export const metadata = {
  title: "Resources & Insights | Mind Magnificence Mental Health",
  description: "Practical, evidence-based articles on anxiety, stress, depression, and relationships.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <main className="container mx-auto px-4 py-24 max-w-5xl">
      <h1 className="mb-12 font-serif text-4xl sm:text-5xl font-semibold text-brand-primary text-center">Resources</h1>
      {posts.length === 0 ? (
        <p className="text-center text-foreground/70 text-lg">No posts published yet. Check back soon!</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="block rounded-3xl border border-brand-primary/10 p-6 hover:shadow-xl hover:shadow-brand-primary/5 transition bg-white group">
              {post.coverImage && (
                <div className="relative w-full aspect-[16/9] mb-6 rounded-2xl overflow-hidden">
                  <Image src={post.coverImage} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              )}
              <div className="flex gap-2 mb-4 flex-wrap">
                {post.tags?.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-2xl font-serif mb-3 text-brand-primary group-hover:text-brand-primary/80 transition-colors">{post.title}</h2>
              <p className="text-foreground/80 leading-relaxed">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
