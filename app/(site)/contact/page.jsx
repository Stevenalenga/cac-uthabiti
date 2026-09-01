import { Suspense } from "react";
import PageHero from "@/components/layouts/PageHero";
import ContactForm from "@/components/contact/ContactForm";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/lib/content/site";

export const metadata = {
  title: "Contact",
  description:
    "Connect with the Collaborative Action for Childcare to explore partnerships, TWG participation, research collaboration, and collective action.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="bg-white text-[var(--muted)]">
      <PageHero
        title="Contact the Collaborative"
        description="Connect with the Collaborative Action for Childcare to explore partnerships, policy engagement, research collaboration, and collective action toward quality, affordable childcare in Africa."
      />

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-2xl font-semibold text-black">
              Our Contact Details
            </h2>
            <p className="mb-10 leading-relaxed">
              The Collaborative Action for Childcare Secretariat is hosted by{" "}
              {siteConfig.hostedBy}. Reach us directly through the details below
              or by submitting the contact form—choose Join, Partner, TWG, or
              Media so we can route your message.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-[var(--brand)]/10 p-3 text-[var(--brand)]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-black">Office Address</h3>
                  <p className="leading-relaxed">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.line3}
                    <br />
                    {siteConfig.address.city}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-[var(--brand)]/10 p-3 text-[var(--brand)]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-black">Phone</h3>
                  <p>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="hover:text-[var(--brand)]"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-[var(--brand)]/10 p-3 text-[var(--brand)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium text-black">Email</h3>
                  <p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-[var(--brand)]"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border p-8 md:p-10">
            <h2 className="mb-6 text-2xl font-semibold text-black">
              Send Us a Message
            </h2>
            <Suspense
              fallback={
                <div className="h-64 animate-pulse rounded-lg bg-black/5" />
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
