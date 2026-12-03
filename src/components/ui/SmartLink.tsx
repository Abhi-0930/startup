"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type SmartLinkProps = ComponentProps<typeof Link> & { href: string };

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Link that works for both page changes and same-page jumps.
 *
 * - Different page ("/about" from "/"): a normal next/link navigation.
 * - Same page ("/#work" or "/" while on the homepage): a plain anchor that scrolls to the
 *   section (or the top) itself. next/link isn't used here because Next.js treats a click to
 *   the current URL as a no-op navigation and cancels our scroll. That's why repeated
 *   clicks on "Work"/"Services" or the logo appeared to do nothing.
 */
export default function SmartLink({ href, onClick, prefetch, replace, scroll, ...props }: SmartLinkProps) {
  const pathname = usePathname();

  const isExternal = /^(mailto:|tel:|https?:)/.test(href);
  const [rawPath, hash] = href.split("#");
  const targetPath = rawPath || pathname;
  const samePage = !isExternal && targetPath === pathname;

  if (!samePage) {
    return <Link href={href} onClick={onClick} prefetch={prefetch} replace={replace} scroll={scroll} {...props} />;
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    const target = hash ? document.getElementById(hash) : null;

    if (target) {
      target.scrollIntoView({ behavior, block: "start" });
      if (window.location.hash !== `#${hash}`) {
        window.history.pushState(window.history.state, "", `${targetPath}#${hash}`);
      }
    } else {
      window.scrollTo({ top: 0, behavior });
      if (window.location.hash) {
        window.history.pushState(window.history.state, "", targetPath);
      }
    }
  };

  return <a href={href} onClick={handleClick} {...(props as ComponentProps<"a">)} />;
}
