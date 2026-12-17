import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ActionLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "blue" | "outline";
  size?: "sm" | "lg";
  external?: boolean;
  showArrow?: boolean;
}

export function ActionLink({
  href,
  children,
  variant = "ink",
  size = "lg",
  external = false,
  showArrow = true,
}: ActionLinkProps) {
  const className = `pill-btn pill-btn-${variant} pill-btn-${size}`;
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="arrow-shift" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return <Link href={href} className={className}>{content}</Link>;
}
