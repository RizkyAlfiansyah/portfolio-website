import HomePage from "@/components/home-page";

export const revalidate = 300;

export default function Page() {
  return <HomePage locale="id" />;
}
