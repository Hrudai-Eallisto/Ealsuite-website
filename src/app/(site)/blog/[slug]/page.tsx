import { BlogPostPage, blogSlugs } from "@/components/pages/BlogPages";

export const dynamicParams = false;
export const generateStaticParams = blogSlugs;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <BlogPostPage locale="en" slug={slug} />;
}
