import type { ReactNode } from "react";

const primaryClass =
  "inline-flex items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition hover:bg-ink/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const secondaryClass =
  "inline-flex items-center justify-center rounded-full border border-ink/25 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

function RouteLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <RouteLink href={href} className={primaryClass}>
      {children}
    </RouteLink>
  );
}

export function SecondaryLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <RouteLink href={href} className={secondaryClass}>
      {children}
    </RouteLink>
  );
}

export function EmailAction({ email }: { email: string }) {
  if (email.includes("@")) {
    return (
      <a href={`mailto:${email}`} className={primaryClass}>
        {email}
      </a>
    );
  }

  return <span className={primaryClass}>{email}</span>;
}

export function MaybeLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return <span className={className}>{children}</span>;
}

export function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <header className="mb-10 max-w-2xl md:mb-14">
      <p className="mb-3 text-xs font-medium tracking-[0.22em] text-accent uppercase">{index}</p>
      <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">{title}</h2>
    </header>
  );
}
