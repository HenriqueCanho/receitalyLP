import type { ComponentType, SVGProps } from "react";
import { Instagram, Youtube } from "lucide-react";

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

const TikTokIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4h3" />
    <path d="M13 8a5 5 0 0 0 5 5" />
  </svg>
);

export const SOCIAL_LINKS: Array<{
  href: string;
  label: string;
  icon: SocialIcon;
}> = [
  {
    href: "https://www.instagram.com/receitaly/?utm_source=ig_web_button_share_sheet",
    label: "Instagram Receitaly",
    icon: Instagram,
  },
  {
    href: "https://www.tiktok.com/@receitaly?_r=1&_t=ZS-94inPEzcrlx",
    label: "TikTok Receitaly",
    icon: TikTokIcon,
  },
  {
    href: "https://www.youtube.com/@Receitaly",
    label: "YouTube Receitaly",
    icon: Youtube,
  },
];
