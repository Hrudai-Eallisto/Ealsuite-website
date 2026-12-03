import ModuleTemplate, { moduleIds } from "@/components/site/ModuleTemplate";

export const dynamicParams = false;
export const generateStaticParams = moduleIds;

export default async function Page({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  return <ModuleTemplate id={module} locale="en" />;
}
