"use client";

import {
  Github,
  Linkedin,
  Instagram,
  Mail,
  type LucideProps,
} from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { motion } from "framer-motion";

type SocialLink = {
  label: string;
  href: string;
  Icon: React.FC<LucideProps>;
  brandColor?: string;
};

const socialLinksConfig: SocialLink[] = [
  {
    label: "GitHub",
    href: socialLinks.github,
    Icon: Github,
    brandColor: "#333333",
  },
  {
    label: "LinkedIn",
    href: socialLinks.linkedin,
    Icon: Linkedin,
    brandColor: "#0A66C2",
  },
  {
    label: "Instagram",
    href: socialLinks.instagram,
    Icon: Instagram,
    brandColor: "#E1306C",
  },
];

export function SocialLinks({
  variant = "icon",
  className = "",
}: {
  variant?: "icon" | "text" | "full";
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {socialLinksConfig.map(({ label, href, Icon }) => (
        <motion.a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.92 }}
          className="flex items-center justify-center w-10 h-10 rounded-lg bg-surface-light dark:bg-card-dark border border-line-light dark:border-line-dark hover:border-brand-blue dark:hover:border-brand-orange transition-all duration-200 group"
        >
          <Icon
            className="w-5 h-5 transition-colors text-ink-muted dark:text-ink-dark-muted group-hover:text-brand-blue dark:group-hover:text-brand-orange"
          />
          {variant !== "icon" && (
            <span className="ml-2 text-sm font-medium text-ink-primary dark:text-ink-dark-primary group-hover:text-brand-blue transition-colors">
              {label}
            </span>
          )}
        </motion.a>
      ))}
    </div>
  );
}

export function SocialLinksFooter() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {[
        { label: "GitHub", href: socialLinks.github, Icon: Github },
        { label: "LinkedIn", href: socialLinks.linkedin, Icon: Linkedin },
        { label: "Instagram", href: socialLinks.instagram, Icon: Instagram },
        { label: "Email", href: `mailto:${socialLinks.email}`, Icon: Mail },
      ].map(({ label, href, Icon }) => (
        <motion.a
          key={label}
          href={href}
          target={href.startsWith("mailto") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          whileHover={{ y: -2, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-200"
        >
          <Icon className="w-4 h-4" />
          {label}
        </motion.a>
      ))}
    </div>
  );
}
