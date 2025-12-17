import React from "react";
import {
  Car,
  Key,
  ShieldCheck,
  Gauge,
  Zap,
  Coins,
  ArrowRight,
  Star,
} from "lucide-react";

const usps = [
  { title: "8.75% p.a.", desc: "Starting interest rates.", icon: Gauge },
  { title: "100% Funding", desc: "On-road price funding available.", icon: ShieldCheck },
  { title: "7 Year Tenure", desc: "Long-term repayment flexibility.", icon: Coins },
  { title: "Instant e-Sanction", desc: "Approval in just 30 minutes.", icon: Zap },
];

const carTypes = [
  {
    title: "New Car Loan",
    desc: "Drive your brand new dream car home with zero hassle.",
    icon: Car,
  },
  {
    title: "Used Car Loan",
    desc: "Up to 90% funding for pre-owned certified cars.",
    icon: Key,
  },
  {
    title: "Loan Against Car",
    desc: "Get instant cash against your existing vehicle.",
    icon: Coins,
  },
];

const CarLoan = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <section className="relative py-14 sm:py-20 lg:py-24 overflow-hidden bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              Pre-Approved Offers Live
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-8xl font-black text-dark leading-tight">
              Get the Keys <br />
              <span className="text-primary italic text-3xl sm:text-4xl lg:text-7xl">
                Faster than ever.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-500 max-w-lg">
              Low EMIs, instant documentation, and 100% transparency.
              Your journey to the driver's seat starts here.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                Apply for Loan
              </button>
              <button className="bg-white border-2 border-gray-100 text-dark px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg hover:border-primary transition-all">
                View Rates
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full" />
            <img
              src="https://images.unsplash.com/photo-1492144534655-ad79c964c9d7?q=80&w=2083&auto=format&fit=crop"
              alt="Luxury Car"
              className="relative z-10 rounded-[40px] sm:rounded-[60px] shadow-2xl object-cover h-[300px] sm:h-[400px] lg:h-[500px] w-full"
            />
          </div>
        </div>
      </section>

      {/* ================= QUICK STATS ================= */}
      <section className="py-14 sm:py-20 lg:py-24 container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {usps.map((usp, i) => (
            <div
              key={i}
              className="p-6 sm:p-8 lg:p-10 rounded-[32px] lg:rounded-[40px] border border-gray-100 bg-white hover:border-primary/40 hover:shadow-2xl transition-all group"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-white transition-all">
                <usp.icon size={28} />
              </div>
              <h4 className="text-xl sm:text-2xl font-black text-dark mb-2">
                {usp.title}
              </h4>
              <p className="text-gray-500 text-sm sm:text-base">{usp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LOAN TYPES ================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-dark rounded-[40px] sm:rounded-[60px] mx-4 sm:mx-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12 sm:mb-20">
            <h2 className="text-primary font-bold uppercase tracking-widest text-xs sm:text-sm">
              Our Portfolio
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white mt-4">
              Choose Your Drive.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {carTypes.map((type, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 p-6 sm:p-8 lg:p-10 rounded-[32px] lg:rounded-[50px] hover:bg-white/10 transition-all group"
              >
                <div className="w-16 sm:w-20 h-16 sm:h-20 bg-primary/20 rounded-2xl sm:rounded-3xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  <type.icon size={32} />
                </div>
                <h4 className="text-2xl sm:text-3xl font-black text-white mb-3">
                  {type.title}
                </h4>
                <p className="text-gray-400 text-sm sm:text-base mb-6">
                  {type.desc}
                </p>
                <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Get Started <ArrowRight size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE ================= */}
      <section className="py-16 sm:py-24 lg:py-32 container mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* IMAGES */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-4 order-2 lg:order-1">
            <div className="space-y-4">
              <div className="h-40 sm:h-52 lg:h-64 bg-gray-100 rounded-[32px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 bg-primary rounded-[32px] text-white">
                <p className="text-3xl sm:text-4xl font-black">30 Min</p>
                <p className="text-xs font-bold uppercase opacity-80">
                  Approval Time
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-6 sm:pt-12">
              <div className="p-6 sm:p-8 bg-dark rounded-[32px] text-white">
                <p className="text-3xl sm:text-4xl font-black">7.5 Lac+</p>
                <p className="text-xs font-bold uppercase opacity-80">
                  Loans Disbursed
                </p>
              </div>
              <div className="h-40 sm:h-52 lg:h-64 bg-gray-100 rounded-[32px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* TEXT */}
          <div className="lg:w-1/2 space-y-6 order-1 lg:order-2">
            <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black text-dark leading-tight">
              Why Payback for <br /> Your New Car?
            </h3>

            <ul className="space-y-5">
              {[
                "Customized EMI plans for professionals",
                "Paperless digital document verification",
                "Partnerships with Maruti, Hyundai, BMW & more",
                "No prepayment charges after 6 months",
                "On-the-spot evaluation for used cars",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Star size={12} fill="currentColor" />
                  </div>
                  <span className="text-gray-600 font-bold text-base sm:text-lg">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <button className="bg-dark text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black hover:bg-primary transition-all">
              Check Your Eligibility
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CarLoan;
