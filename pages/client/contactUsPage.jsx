import { FaLocationDot } from "react-icons/fa6";
import { MdLocalPostOffice } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import PageHeader from "../component/ui/PageHeader";

export default function ContactUsPage() {
  const contactItems = [
    { icon: FaLocationDot, label: "Address", value: "57/13, Galkanuwa Road, Gorakana, Moratuwa, Sri Lanka" },
    { icon: MdLocalPostOffice, label: "Postal Code", value: "10400" },
    { icon: FaPhoneAlt, label: "Phone", value: "+94 76 560 1923 / +94 76 965 3219", links: ["tel:+94765601923", "tel:+94769653219"] },
    { icon: IoLogoWhatsapp, label: "WhatsApp", value: "+94 76 965 3219", link: "https://wa.me/94769653219" },
  ];

  return (
    <div>
      <PageHeader title="Get in Touch" subtitle="We're here to help plan your perfect Sri Lankan adventure." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900">Ceylonese (Pvt) Ltd</h2>
              <p className="mt-2 text-slate-600">Your trusted partner for travel across Sri Lanka.</p>
            </div>

            <div className="space-y-5">
              {contactItems.map(({ icon: Icon, label, value, link, links }) => (
                <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-sm">
                  <div className="p-3 rounded-xl bg-brand-50 text-brand-600 shrink-0">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">{label}</p>
                    {link ? (
                      <a href={link} target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-brand-600 transition-colors font-medium">
                        {value}
                      </a>
                    ) : links ? (
                      <p className="text-slate-800 font-medium">
                        <a href={links[0]} className="hover:text-brand-600 transition-colors">+94 76 560 1923</a>
                        {" / "}
                        <a href={links[1]} className="hover:text-brand-600 transition-colors">+94 76 965 3219</a>
                      </p>
                    ) : (
                      <p className="text-slate-800 font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-100 h-[400px] lg:h-auto min-h-[350px]">
            <iframe
              src="https://www.google.com/maps?q=6.7597755713636465,79.90121462272857&hl=en&z=18&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office location"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
