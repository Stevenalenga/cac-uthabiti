"use client";

import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-white text-[rgba(0,0,0,.7)]">
      {/* ================= HERO ================= */}
      <section className="bg-[#e54c32] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Contact the Collaborative
          </h1>
          <p className="max-w-2xl mx-auto text-white/90 text-lg leading-relaxed">
            Connect with the Collaborative Action for Childcare to explore
            partnerships, policy engagement, research collaboration, and
            collective action toward quality, affordable childcare in Africa.
          </p>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          {/* ---------- CONTACT DETAILS ---------- */}
          <div>
            <h2 className="text-2xl font-semibold text-black mb-6">
              Our Contact Details
            </h2>

            <p className="mb-10 leading-relaxed">
              The Collaborative Action for Childcare Secretariat is hosted by
              Uthabiti Africa. You may reach us directly through the details
              below or by submitting the contact form.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-black">
                    Office Address
                  </h4>
                  <p className="leading-relaxed">
                    Mwaka Estate, House 3431, Suna Close <br />
                    Dagoretti Corner <br />
                    P.O. Box 3493 City Square 00200 <br />
                    Nairobi, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-black">Phone</h4>
                  <p>(+254) 714 262 626</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-[#e54c32]/10 text-[#e54c32]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-black">Email</h4>
                  <p>cac@uthabitiafrica.org</p>
                </div>
              </div>
            </div>
          </div>

          {/* ---------- CONTACT FORM ---------- */}
          <div className="border rounded-2xl p-8 md:p-10">
            <h2 className="text-2xl font-semibold text-black mb-6">
              Send Us a Message
            </h2>

            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#e54c32]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#e54c32]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Reason for reaching out"
                  className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#e54c32]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#e54c32]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#e54c32] text-white px-8 py-3 rounded-lg hover:bg-[#e54c32]/90 transition font-medium cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}