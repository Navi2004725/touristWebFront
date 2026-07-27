import { FaHeart, FaGlobeAsia, FaUsers, FaAward } from "react-icons/fa";
import PageHeader from "../component/ui/PageHeader";

const values = [
  { icon: FaHeart, title: "Passion for Travel", description: "We love Sri Lanka and want every visitor to experience its magic firsthand." },
  { icon: FaGlobeAsia, title: "Local Expertise", description: "Born and raised on the island — we know the hidden gems beyond the guidebooks." },
  { icon: FaUsers, title: "Traveler First", description: "Your comfort and safety are our top priorities on every booking and journey." },
  { icon: FaAward, title: "Trusted Service", description: "Reliable bookings, transparent pricing, and dedicated support when you need it." },
];

export default function AboutUsPage() {
  return (
    <div>
      <PageHeader title="About Ceylon Sudda" subtitle="Connecting travelers with the beauty, culture, and warmth of Sri Lanka since day one." />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-slate-900">Our Story</h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Ceylon Sudda is a travel platform built by Ceylonese (Pvt) Ltd, based in Moratuwa, Sri Lanka. We started with a simple mission: make it easy for travelers from around
              the world to discover and book authentic Sri Lankan experiences.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              From serene beach resorts in the south to misty hill-country retreats in Ella, we partner with quality hotels and local providers to bring you the best of the island
              — all through one seamless platform.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
            <img src="public\landscape.jpg" alt="Sri Lanka landscape" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-slate-900 text-center mb-12">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="text-center p-6 rounded-2xl border border-slate-100 card-hover">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-50 flex items-center justify-center text-brand-600 mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
