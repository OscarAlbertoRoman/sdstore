import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/blog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artículos sobre productividad, IA, diseño y marketing digital.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
      <p className="mt-2 text-muted-foreground">Ideas y guías prácticas sobre IA, diseño, marketing y productividad.</p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border/60"
          >
            <div className="relative aspect-16/9 overflow-hidden bg-muted">
              <Image
                src={post.portada}
                alt={post.titulo}
                fill
                unoptimized
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <span className="text-xs text-muted-foreground">{formatDate(post.fecha)}</span>
              <h2 className="font-semibold tracking-tight group-hover:underline">{post.titulo}</h2>
              <p className="line-clamp-2 text-sm text-muted-foreground">{post.descripcion}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
