import { Mail, MapPin } from "lucide-react";
import { ContactForm } from "../components/ContactForm";
import { SectionHeading } from "../components/SectionHeading";
import { SocialLinks } from "../components/SocialLinks";

export function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-[#273449]/70">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's build something together"
          description="Open to full-stack developer roles, internships, and freelance web application projects. Send a note or reach out directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-[14px] bg-[#141D2E] border border-[#273449] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-[#0B1120] border border-[#273449] text-[#63D6A5] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A5B4C8]">Direct Email</p>
                  <a
                    href="mailto:hello@devfolio.dev"
                    className="text-base font-semibold text-[#F1F5F9] hover:text-[#63D6A5] transition-colors break-all"
                  >
                    hello@devfolio.dev
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-[10px] bg-[#0B1120] border border-[#273449] text-[#63D6A5] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#A5B4C8]">Availability</p>
                  <p className="text-base font-medium text-[#F1F5F9]">
                    Remote &amp; Relocation Ready
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#273449]">
                <p className="text-sm text-[#A5B4C8] mb-3">Find me online</p>
                <SocialLinks showLabels />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
