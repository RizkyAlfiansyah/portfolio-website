import ProjectPage, { projectMetadata } from "@/components/project-page";

type Props = { params: Promise<{ slug: string }> };
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: Props) {
  return projectMetadata((await params).slug, "id");
}

export default async function Page({ params }: Props) {
  return <ProjectPage slug={(await params).slug} locale="id" />;
}
