import Link from "@/components/ui/SmartLink";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

type Tone = "light" | "paper" | "dark";

const toneClasses: Record<Tone, string> = {
  light: "bg-surface text-ink",
  paper: "bg-paper text-ink",
  dark: "bg-ink text-white",
};

export function Section({
  id,
  tone = "light",
  className,
  children,
  ...rest
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      id={id}
      className={cn("relative py-24 md:py-36 scroll-mt-20", toneClasses[tone], className)}
      {...rest}
    >
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  index,
  children,
  className,
  tone = "light",
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "type-eyebrow flex items-center gap-3",
        tone === "dark" ? "text-white/50" : "text-subtle",
        className
      )}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {index && <span className={tone === "dark" ? "text-white/80" : "text-ink"}>{index}</span>}
      <span>{children}</span>
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonVariant = "primary" | "secondary" | "inverse" | "ghost-dark";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-ink-soft",
  secondary: "border border-line-strong text-ink hover:border-ink",
  inverse: "bg-white text-ink hover:bg-paper",
  "ghost-dark": "border border-white/20 text-white hover:border-white/60",
};

const arrowVariants: Record<ButtonVariant, string> = {
  primary: "bg-white/10",
  secondary: "bg-ink/5",
  inverse: "bg-ink/5",
  "ghost-dark": "bg-white/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  size = "md",
}: {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  size?: "md" | "lg";
}) {
  const classes = cn(
    "group inline-flex items-center gap-3 rounded-full font-medium transition-colors duration-300",
    size === "lg" ? "h-14 pl-7 pr-2 text-base" : "h-12 pl-6 pr-1.5 text-[15px]",
    buttonVariants[variant],
    className
  );
  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className={cn(
          "flex items-center justify-center rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-45",
          size === "lg" ? "h-10 w-10" : "h-9 w-9",
          arrowVariants[variant]
        )}
      >
        <ArrowUpRight size={size === "lg" ? 18 : 16} strokeWidth={1.75} />
      </span>
    </>
  );

  if (external) {
    const isMail = href.startsWith("mailto:");
    return (
      <a href={href} target={isMail ? undefined : "_blank"} rel={isMail ? undefined : "noopener noreferrer"} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

/** Underlined text link with an arrow, for tertiary actions. */
export function TextLink({
  href,
  children,
  className,
  tone = "light",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 border-b pb-1 text-[15px] font-medium transition-colors",
        tone === "dark" ? "border-white/25 text-white hover:border-white" : "border-line-strong text-ink hover:border-ink",
        className
      )}
    >
      {children}
      <ArrowUpRight size={15} strokeWidth={1.75} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}
