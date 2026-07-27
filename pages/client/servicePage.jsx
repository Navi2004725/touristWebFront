import { Link } from "react-router-dom";
import { MdHotel, MdTrain, MdPlace, MdExplore } from "react-icons/md";
import { FaArrowRight, FaStar } from "react-icons/fa";
import Button from "../component/ui/Button";

const services = [
  {
    title: "Accommodation",
    description: "From boutique hotels to beachfront resorts — find the perfect stay for your Sri Lankan adventure.",
    image: "accomodation.jpg",
    link: "/accomodations",
    icon: MdHotel,
    cta: "Browse Hotels",
    available: true,
  },
  {
    title: "Transportation",
    description: "Scenic train rides through tea country, private transfers, and comfortable vehicles for every journey.",
    image: "transpotation.jpg",
    icon: MdTrain,
    cta: "Coming Soon",
    available: false,
  },
  {
    title: "Destinations",
    description: "Sigiriya, Ella, Galle Fort, Yala — curated experiences to the island's most iconic landmarks.",
    image: "destination.jpg",
    icon: MdPlace,
    cta: "Coming Soon",
    available: false,
  },
];

const highlights = [
  { value: "8", label: "UNESCO Sites" },
  { value: "1,300+", label: "Km of Coastline" },
  { value: "24/7", label: "Travel Support" },
  { value: "4.8", label: "Traveler Rating", icon: FaStar },
];

export default function ServicePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700" />
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1588258344083-25748bb852a0?w=1920&q=80')" }}
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-sm font-medium mb-6 border border-white/20">
              <MdExplore className="text-brand-300" />
              Discover the Pearl of the Indian Ocean
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Welcome to <span className="text-brand-300">Ceylon Sudda</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-100 leading-relaxed max-w-xl">
              Plan your dream Sri Lankan getaway — book stays, explore destinations, and travel with confidence.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/accomodations">
                <Button variant="accent" size="lg" className="group">
                  Find Your Stay
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/aboutUs">
                <Button variant="secondary" size="lg" className="!bg-white/10 !text-white !border-white/30 hover:!bg-white/20">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-sand-50 to-transparent" />
      </section>

      {/* Stats */}
      <section className="py-12 -mt-8 relative z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map(({ value, label, icon: Icon }) => (
              <div key={label} className="bg-white rounded-2xl p-6 text-center shadow-lg shadow-brand-900/5 card-hover">
                <div className="flex items-center justify-center gap-1">
                  <span className="font-display text-3xl font-bold text-brand-700">{value}</span>
                  {Icon && <Icon className="text-amber-400 text-lg" />}
                </div>
                <p className="text-sm text-slate-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-slate-900">Our Services</h2>
            <p className="mt-4 text-slate-600 max-w-2xl mx-auto">Everything you need for an unforgettable Sri Lankan journey, all in one place.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map(({ title, description, image, link, icon: Icon, cta, available }) => (
              <div key={title} className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-slate-200/50 card-hover border border-slate-100">
                <div className="relative h-52 overflow-hidden">
                  <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80"; }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                    <div className="p-2 rounded-lg bg-brand-600/80 backdrop-blur-sm">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 leading-relaxed">{description}</p>
                  <div className="mt-5">
                    {available ? (
                      <Link to={link}>
                        <Button variant="primary" size="md" className="w-full group">
                          {cta}
                          <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    ) : (
                      <Button variant="secondary" size="md" className="w-full opacity-60 cursor-not-allowed" disabled>
                        {cta}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-700 to-brand-900" />
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&q=80')" }}
          />
          <div className="relative px-8 py-14 md:py-16 text-center text-white">
            <h2 className="font-display text-3xl md:text-4xl font-bold">Ready to explore Sri Lanka?</h2>
            <p className="mt-4 text-brand-100 max-w-lg mx-auto">Start planning your trip today. Browse handpicked hotels and book your perfect stay in minutes.</p>
            <Link to="/accomodations" className="inline-block mt-8">
              <Button variant="accent" size="lg">Start Booking</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
