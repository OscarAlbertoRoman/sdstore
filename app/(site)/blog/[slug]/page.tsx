import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { formatDate } from "@/lib/format";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.titulo,
    description: post.descripcion,
    openGraph: { title: post.titulo, description: post.descripcion, images: [{ url: post.portada }] },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <span className="text-sm text-muted-foreground">{formatDate(post.fecha)}</span>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{post.titulo}</h1>

      <div className="relative mt-8 aspect-16/9 overflow-hidden rounded-2xl bg-muted">
        <Image src={post.portada} alt={post.titulo} fill unoptimized className="object-cover" priority />
      </div>

      <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-semibold prose-a:text-brand">
        <Markdown remarkPlugins={[remarkGfm]}>{post.contenido}</Markdown>
      </div>
    </article>
  );
}
