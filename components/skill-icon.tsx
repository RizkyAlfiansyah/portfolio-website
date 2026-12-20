import type { IconType } from "react-icons";
import {
  LuBrainCircuit, LuCable, LuClipboardCheck, LuCodeXml, LuFileJson,
  LuMonitorSmartphone, LuTerminal, LuWorkflow
} from "react-icons/lu";
import { RiBearSmileFill } from "react-icons/ri";
import {
  SiAirtable, SiAntdesign, SiBootstrap, SiCss, SiFirebase, SiGit, SiGooglemaps,
  SiHtml5, SiJavascript, SiKotlin, SiLaravel, SiNextdotjs, SiPhp, SiReact,
  SiRedux, SiSass, SiTailwindcss, SiTypescript, SiWebflow
} from "react-icons/si";

const icons = new Map<string, IconType>([
  ["React.js", SiReact],
  ["Next.js", SiNextdotjs],
  ["TypeScript", SiTypescript],
  ["JavaScript (ES6+)", SiJavascript],
  ["HTML5", SiHtml5],
  ["CSS3", SiCss],
  ["Tailwind CSS", SiTailwindcss],
  ["Sass", SiSass],
  ["Ant Design", SiAntdesign],
  ["Bootstrap", SiBootstrap],
  ["Webflow Component Integration", SiWebflow],
  ["LLM API Integration", LuBrainCircuit],
  ["Prompt Engineering", LuTerminal],
  ["Structured Response Parsing", LuFileJson],
  ["AI-Assisted Workflow Automation", LuWorkflow],
  ["Zustand", RiBearSmileFill],
  ["Redux", SiRedux],
  ["RESTful API Integration", LuCable],
  ["Google Maps API", SiGooglemaps],
  ["Airtable API", SiAirtable],
  ["Firebase", SiFirebase],
  ["Git", SiGit],
  ["Kotlin (Mobile)", SiKotlin],
  ["PHP", SiPhp],
  ["Laravel", SiLaravel],
  ["Responsive Web Design", LuMonitorSmartphone],
  ["UI/UX Design Validation", LuClipboardCheck]
]);

export function SkillIcon({ name }: { name: string }) {
  const Icon = icons.get(name) ?? LuCodeXml;
  return <Icon aria-hidden="true" className="size-4 shrink-0" />;
}
