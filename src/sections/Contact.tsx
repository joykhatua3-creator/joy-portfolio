import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { ScrollReveal } from "../components/ScrollReveal";
import { SectionHeading } from "../components/SectionHeading";
import { SocialLinks } from "../components/SocialLinks";

export function Contact() {
  return (
    <section id="contact" className="section-padding scroll-mt-20 border-t border-line/70">
      <div className="container-shell">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's build something together"
            description="Open to full-stack developer roles, internships, and freelance web application projects. Send a note or reach out directly."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <ScrollReveal className="lg:col-span-5 space-y-5" delay={0.05}>
            <div className="rounded-[14px] bg-surface border border-line p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-page border border-line text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Direct Email</p>
                  <a
                    href="mailto:hello@devjoy.dev"
                    className="text-base font-semibold text-ink hover:text-accent transition-colors break-all"
                  >
                    hello@devjoy.dev
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-page border border-line text-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted">Availability</p>
                  <p className="text-base font-medium text-ink">
                    Remote &amp; Relocation Ready
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-line">
                <p className="text-sm text-muted mb-3">Find me online</p>
                <SocialLinks showLabels />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-7" delay={0.1}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
