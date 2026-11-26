import type { Metadata } from "next";
import { Mail, ArrowUpRight } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  OrcidIcon,
  FacebookIcon,
} from "@/components/icons/BrandIcons";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact information for ${profile.name}. Open to engineering projects, research discussions, and academic opportunities.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact | ${profile.name}`,
    description: `Contact ${profile.name} — open to engineering collaboration and computer vision research discussions.`,
    url: "https://maopu.com.bd/contact",
  },
};

const contactItems = [
  {
    label: "Email",
    value: profile.socialLinks.rawEmail,
    href: profile.socialLinks.email,
    note: "Primary communication channel",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/maopu2001",
    href: profile.socialLinks.github,
    note: "Public code repositories & experiments",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/maopu",
    href: profile.socialLinks.linkedin,
    note: "Professional profile & updates",
    icon: LinkedinIcon,
  },
  ...(profile.socialLinks.orcid
    ? [
        {
          label: "ORCID",
          value: profile.socialLinks.orcid.replace("https://orcid.org/", ""),
          href: profile.socialLinks.orcid,
          note: "Academic researcher identifier & publications",
          icon: OrcidIcon,
        },
      ]
    : []),
  ...(profile.socialLinks.facebook
    ? [
        {
          label: "Facebook",
          value: "facebook.com/maopu2001",
          href: profile.socialLinks.facebook,
          note: "Personal social updates",
          icon: FacebookIcon,
        },
      ]
    : []),
];

export default function ContactPage() {
  return (
    <>
      <Section
        title="Send a Message"
        subtitle="Have an inquiry, project proposal, or academic collaboration in mind? Drop a message below."
      >
        <ContactForm />
      </Section>

      <Section
        title="Direct Channels"
        subtitle="Prefer direct communication? Feel free to reach out via these channels."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {contactItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="group block cursor-pointer space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md hover:shadow-accent/5 active:scale-[0.99]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-xl border border-border bg-muted/60 text-foreground transition-colors group-hover:border-accent/40 group-hover:text-accent-strong">
                      <Icon className="size-4" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-accent-strong">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-strong" />
                </div>

                <div>
                  <span className="block font-serif text-lg font-bold text-foreground transition-colors group-hover:text-accent-strong">
                    {item.value}
                  </span>
                </div>

                <p className="font-mono text-xs text-muted-foreground">
                  {item.note}
                </p>
              </a>
            );
          })}
        </div>
      </Section>

      <Section title="Academic & Engineering Collaboration">
        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <p className="text-sm leading-relaxed text-muted-foreground">
            My primary objective is long-term growth toward university teaching
            and computer science research. If you are a researcher, educator, or
            software engineer working on meaningful open-source systems,
            computer vision models, or educational technology, feel free to
            reach out directly via email.
          </p>
        </div>
      </Section>
    </>
  );
}
