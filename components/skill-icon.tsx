import type { IconType } from "react-icons";
import {
  SiAirtable, SiAntdesign, SiBootstrap, SiChartdotjs, SiCloudflare, SiCoolify, SiCss,
  SiDocker, SiDrizzle, SiFfmpeg, SiFirebase, SiGit, SiGo, SiGooglemaps, SiHtml5,
  SiJavascript, SiKotlin, SiLaravel, SiLottiefiles, SiMaplibre, SiMui, SiNestjs,
  SiNextdotjs, SiNodedotjs, SiOnnx, SiOpencv, SiPayloadcms, SiPhp, SiPostgresql,
  SiPrisma, SiPwa, SiPython, SiRadixui, SiReact, SiReacthookform, SiReactquery,
  SiReacttable, SiRedis, SiRedux, SiRust, SiSass, SiSentry, SiStrapi, SiStripe,
  SiSupabase, SiTailwindcss, SiTanstack, SiTauri, SiThreedotjs, SiTurborepo,
  SiTypescript, SiVercel, SiVite, SiWebflow, SiXstate, SiYolo, SiZod
} from "react-icons/si";
import { TbBrandAws, TbCode } from "react-icons/tb";
import { DokployIcon } from "@/components/dokploy-icon";

const brands: [IconType, string, ...string[]][] = [
  [SiReact, "#087ea4", "React", "React.js"],
  [SiNextdotjs, "#000000", "Next.js", "Next"],
  [SiTypescript, "#3178c6", "TypeScript", "TS"],
  [DokployIcon, "#000000", "Dokploy"],
  [SiJavascript, "#f7df1e", "JavaScript", "JavaScript (ES6+)", "JS"],
  [SiHtml5, "#e34f26", "HTML5", "HTML"],
  [SiCss, "#663399", "CSS3", "CSS"],
  [SiTailwindcss, "#06b6d4", "Tailwind CSS", "Tailwind"],
  [SiSass, "#cc6699", "Sass"],
  [SiAntdesign, "#1677ff", "Ant Design", "antd"],
  [SiBootstrap, "#7952b3", "Bootstrap"],
  [SiWebflow, "#146ef5", "Webflow Component Integration", "Webflow"],
  [SiRedux, "#764abc", "Redux", "Redux Toolkit"],
  [SiGooglemaps, "#34a853", "Google Maps API", "Google Maps"],
  [SiAirtable, "#18bfff", "Airtable API", "Airtable"],
  [SiFirebase, "#dd2c00", "Firebase"],
  [SiGit, "#f05032", "Git"],
  [SiKotlin, "#7f52ff", "Kotlin (Mobile)", "Kotlin"],
  [SiVercel, "#000000", "Vercel"],
  [SiPhp, "#777bb4", "PHP"],
  [SiLaravel, "#ff2d20", "Laravel"],
  [SiCoolify, "#6b16ed", "Coolify"],
  [SiTanstack, "#ece8d1", "TanStack Start", "TanStack Form", "TanStack Router", "TanStack"],
  [SiReactquery, "#ff4154", "TanStack Query", "React Query"],
  [SiReacttable, "#ff4154", "TanStack Table", "React Table", "material-react-table"],
  [SiVite, "#9135ff", "Vite"],
  [SiNestjs, "#e0234e", "NestJS"],
  [SiPrisma, "#2d3748", "Prisma"],
  [SiPostgresql, "#4169e1", "PostgreSQL", "Postgres"],
  [SiRedis, "#ff4438", "Redis"],
  [SiRust, "#000000", "Rust"],
  [SiTauri, "#24c8d8", "Tauri"],
  [SiFfmpeg, "#007808", "FFmpeg"],
  [SiMaplibre, "#396cb2", "MapLibre GL", "MapLibre"],
  [SiDrizzle, "#c5f74f", "Drizzle ORM", "Drizzle"],
  [TbBrandAws, "#232f3e", "S3", "S3 Media", "S3 Storage", "Amazon S3", "AWS S3"],
  [SiPayloadcms, "#000000", "Payload CMS", "Payload"],
  [SiThreedotjs, "#000000", "Three.js"],
  [SiLottiefiles, "#00ddb3", "Lottie", "LottieFiles"],
  [SiRadixui, "#161618", "Radix UI"],
  [SiGo, "#00add8", "Go", "Golang"],
  [SiPwa, "#5a0fc8", "Workbox PWA", "PWA"],
  [SiPython, "#3776ab", "Python"],
  [SiOpencv, "#5c3ee8", "OpenCV"],
  [SiOnnx, "#005ced", "ONNX", "ONNX Runtime"],
  [SiYolo, "#111f68", "YOLOX-s", "YOLOX", "YOLO"],
  [SiStripe, "#635bff", "Stripe"],
  [SiSentry, "#362d59", "Sentry"],
  [SiChartdotjs, "#ff6384", "Chart.js"],
  [SiReacthookform, "#ec5990", "React Hook Form"],
  [SiZod, "#408aff", "Zod"],
  [SiTurborepo, "#ff1e56", "Turborepo"],
  [SiMui, "#007fff", "Material UI", "MUI", "MUI Joy"],
  [SiXstate, "#2c3e50", "XState"],
  [SiNodedotjs, "#5fa04e", "Node", "Node.js"],
  [SiDocker, "#2496ed", "Docker"],
  [SiCloudflare, "#f38020", "Cloudflare", "Cloudflare R2"],
  [SiStrapi, "#4945ff", "Strapi"],
  [SiSupabase, "#3fcf8e", "Supabase"]
];

function normalize(name: string) {
  return name.trim().toLowerCase().replace(/\s+v?\d+(\.\d+)*$/, "").replace(/[\s._-]/g, "");
}

const icons = new Map<string, { Icon: IconType; color: string }>();
for (const [Icon, color, ...names] of brands) {
  for (const name of names) icons.set(normalize(name), { Icon, color });
}

export function SkillIcon({ name, className, monochrome = false }: {
  name: string;
  className: string;
  monochrome?: boolean;
}) {
  const { Icon, color } = icons.get(normalize(name)) ?? { Icon: TbCode, color: "#5A5D6B" };
  const darkTile = Icon === SiJavascript || Icon === SiTanstack || Icon === SiDrizzle;
  return (
    <Icon aria-hidden="true" className={className}
      style={monochrome ? undefined : { color, backgroundColor: darkTile ? "black" : undefined }} />
  );
}
