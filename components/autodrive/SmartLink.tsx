import { Globe, Image as ImageIcon } from "lucide-react";

const ICONS = { globe: Globe, image: ImageIcon };

/** An external link shown as an inline chip: object icon, real title, source. */
export function SmartLink({
  href,
  title,
  source,
  icon = "globe",
}: {
  href: string;
  title: string;
  source?: string;
  icon?: keyof typeof ICONS;
}) {
  const Icon = ICONS[icon];
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="relative inline-flex items-center gap-1.5 rounded-medium border border-line bg-surface-raised px-1.5 py-0.5 align-middle transition-colors hover:border-link"
    >
      <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-icon-subtle" />
      <span>
        <span className="text-link">{title}</span>
        {source && ` · ${source}`}
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
