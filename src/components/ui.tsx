import type { ReactNode } from "react";

const primaryClass = "action action-primary";
const secondaryClass = "action action-secondary";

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
