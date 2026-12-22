import RootLayout, { siteMetadata } from "@/components/root-layout";

export const metadata = siteMetadata("id");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout locale="id">{children}</RootLayout>;
}
