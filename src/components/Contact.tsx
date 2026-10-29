import { useLocale } from "../i18n/LocaleProvider";
import { ShaderField } from "../shaders/ShaderField";
import { MaybeLink } from "./ui";

function GiantLink({ email }: { email: string }) {
  const className =
    "group relative inline-block max-w-full font-serif text-[clamp(2.2rem,7vw,6rem)] leading-[1.05] break-words text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-paper";
  const underline = (
    <span className="underline-draw absolute inset-x-0 -bottom-2 h-px origin-left scale-x-0 bg-paper/70 transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
  );

  if (email.includes("@")) {
    return (
      <a href={`mailto:${email}`} className={className}>
        {email}
        {underline}
      </a>
    );
  }

  return (
    <span className={className}>
      {email}
      {underline}
    </span>
  );
}

export function Contact() {
  const { t } = useLocale();

  return (
    <section id="contact" className="relative min-h-svh bg-[#070708]">
      <ShaderField variant="contact" />
      <div className="relative z-10 mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center px-6 py-28 text-center">
        <p className="text-2xl text-paper/70 sm:text-3xl">{t.contact.body}</p>
        <div className="mt-5">
          <GiantLink email={t.contact.email} />
        </div>
        <ul className="mt-16 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm text-paper/45">
          {t.contact.links.map((link) => (
            <li key={link.label}>
              <MaybeLink
                href={link.href}
                className="hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
              >
                {link.label}
              </MaybeLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
