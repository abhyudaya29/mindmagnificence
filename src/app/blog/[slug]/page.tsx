import { getPostBySlug, getPublishedPosts } from "@/lib/notion";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 py-24">
      <Link href="/blog" className="inline-flex items-center text-sm font-medium text-brand-accent hover:text-brand-primary mb-8 transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to all resources
      </Link>
      
      {post.coverImage && (
        <div className="relative w-full aspect-[21/9] mb-12 rounded-3xl overflow-hidden shadow-lg shadow-brand-primary/10">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" />
        </div>
      )}
      
      <h1 className="font-serif text-4xl sm:text-5xl text-brand-primary font-semibold mb-12 leading-tight">{post.title}</h1>
      
      <div className="prose prose-lg prose-headings:font-serif prose-headings:text-brand-primary prose-a:text-brand-accent hover:prose-a:text-brand-primary prose-a:transition-colors max-w-none text-foreground/80">
        <MDXRemote source={post.markdown} />
      </div>
    </article>
  );
}
