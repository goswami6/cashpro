// src/pages/HomeLoan.jsx
import React from "react";
import {
  Home,
  Percent,
  Clock,
  FileText,
  CheckCircle2,
  Building2,
  Paintbrush,
  Landmark,
  ArrowRight,
} from "lucide-react";

const benefits = [
  { title: "8.40% p.a.", desc: "Attractive starting interest rates.", icon: Percent },
  { title: "30 Years", desc: "Flexible long-term repayment tenure.", icon: Clock },
  { title: "Quick Sanction", desc: "Digital processing for fast results.", icon: CheckCircle2 },
  { title: "Easy Docs", desc: "Minimal and paperless documentation.", icon: FileText },
];

const loanTypes = [
  { title: "New Home Loan", desc: "Purchase your first property with ease.", icon: Home },
  { title: "Plot Loan", desc: "Funding for residential plot purchases.", icon: Landmark },
  { title: "Home Renovation", desc: "Upgrade your living space today.", icon: Paintbrush },
  { title: "Balance Transfer", desc: "Switch to lower rates and save more.", icon: Building2 },
];

const HomeLoan = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-32 px-4 sm:px-6">
        <div className="absolute top-0 right-0 w-72 h-72 sm:w-[500px] sm:h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-56 h-56 sm:w-[300px] sm:h-[300px] bg-blue-500/5 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* LEFT */}
          <div className="lg:w-1/2 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-xs font-bold uppercase tracking-widest">
                Home Loan Solutions
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-7xl font-black text-dark leading-tight">
              Your Future <br />
              <span className="text-primary italic">Starts At Home.</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0">
              Unlock the doors to your dream house with flexible financing,
              expert advice, and India's top banking partners.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-primary text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2 justify-center group">
                Apply Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white border border-gray-200 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black text-base sm:text-lg hover:bg-gray-50 transition-all">
                Check Eligibility
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="lg:w-1/2 relative w-full">
            <div className="rounded-[32px] sm:rounded-[60px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                alt="Home"
                className="w-full h-64 sm:h-96 lg:h-[600px] object-cover hover:scale-110 transition-transform duration-[2s]"
              />
            </div>

            {/* FLOATING CARD */}
            <div className="hidden md:block absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl animate-bounce-slow">
              <p className="text-xs font-bold uppercase text-gray-500 mb-1">
                Interest Starts From
              </p>
              <p className="text-3xl font-black text-primary">8.40%*</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS ================= */}
      <section className="bg-gray-50/50 py-14 sm:py-16 lg:py-24 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <div
              key={i}
              className="
          group
          p-6 sm:p-8
          bg-white
          rounded-3xl
          border border-gray-100
          transition-all duration-500
          hover:shadow-xl hover:-translate-y-2
        "
            >
              {/* ICON */}
              <div
                className="
            w-14 h-14
            bg-gray-50
            rounded-2xl
            flex items-center justify-center
            mb-5
            transition-all duration-500
            group-hover:bg-primary
            group-hover:shadow-[0_0_25px_rgba(30,142,62,0.5)]
          "
              >
                <b.icon
                  size={26}
                  className="
              text-gray-700
              transition-all duration-500
              group-hover:text-white
              group-hover:scale-110
            "
                />
              </div>

              {/* TEXT */}
              <h4 className="text-xl sm:text-2xl font-black">
                {b.title}
              </h4>
              <p className="text-gray-500 text-sm sm:text-base">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </section>


      {/* ================= LOAN TYPES ================= */}
      <section className="py-14 sm:py-16 lg:py-24 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3 text-center lg:text-left">
            <h2 className="text-primary text-xs font-bold uppercase tracking-widest mb-3">
              Categories
            </h2>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black">
              Solutions for Every Journey.
            </h3>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {loanTypes.map((type, i) => (
              <div key={i} className="p-6 sm:p-8 bg-white rounded-3xl border border-gray-100 hover:border-primary/30 transition-all">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <type.icon size={24} />
                  </div>
                  <h4 className="text-lg font-bold">{type.title}</h4>
                </div>
                <p className="text-gray-500 text-sm">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= PROCESS ================= */}
      <section className="
  py-14 sm:py-20 lg:py-24
  bg-dark
  rounded-[32px] sm:rounded-[48px] lg:rounded-[60px]
  mx-4 sm:mx-6
  mb-10 sm:mb-12
">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* HEADER */}
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white">
              How it Works
            </h3>
            <p className="text-gray-400 mt-3 sm:mt-4 text-sm sm:text-base">
              Simple, transparent, and completely digital.
            </p>
          </div>

          {/* STEPS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 relative">
            {[
              {
                step: "01",
                title: "Instant Application",
                desc: "Share your details via our secure digital portal.",
              },
              {
                step: "02",
                title: "Fast Verification",
                desc: "Our experts verify and pick up documents.",
              },
              {
                step: "03",
                title: "Quick Sanction",
                desc: "Get your loan approved and disbursed.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative group text-center lg:text-left px-2 sm:px-0"
              >
                {/* BIG NUMBER */}
                <div
                  className="
              text-5xl sm:text-6xl lg:text-7xl
              font-black text-white/5
              absolute -top-8 sm:-top-10
              left-1/2 lg:left-0
              -translate-x-1/2 lg:translate-x-0
              group-hover:text-primary/20
              transition-colors
            "
                >
                  {item.step}
                </div>

                {/* CONTENT */}
                <div className="relative z-10 pt-6 sm:pt-8">
                  <h4 className="
              text-lg sm:text-xl lg:text-2xl
              font-bold text-white
              mb-3
              flex items-center
              justify-center lg:justify-start
              gap-3
            ">
                    <span className="w-6 sm:w-8 h-[2px] bg-primary"></span>
                    {item.title}
                  </h4>

                  <p className="
              text-gray-400
              text-sm sm:text-base
              leading-relaxed
              max-w-xs
              mx-auto lg:mx-0
            ">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-14 sm:py-20 lg:py-32 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* IMAGE / DECORATIVE SIDE */}
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-10 -left-10 w-32 sm:w-40 h-32 sm:h-40 bg-primary/10 rounded-full blur-3xl" />

            <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4">
              {/* LEFT COLUMN */}
              <div className="space-y-3 sm:space-y-4">
                <div className="h-48 sm:h-64 rounded-[32px] sm:rounded-[40px] bg-gray-100 overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=2070&auto=format&fit=crop"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    alt="Financial Planning"
                  />
                </div>

                <div className="h-28 sm:h-32 rounded-[24px] sm:rounded-[32px] bg-primary flex items-center justify-center p-4 sm:p-6 text-white">
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-black">25+</p>
                    <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest">
                      Bank Partners
                    </p>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-12">
                <div className="h-28 sm:h-32 rounded-[24px] sm:rounded-[32px] bg-dark flex items-center justify-center p-4 sm:p-6 text-white">
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-black">98%</p>
                    <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest">
                      Success Rate
                    </p>
                  </div>
                </div>

                <div className="h-48 sm:h-64 rounded-[32px] sm:rounded-[40px] bg-gray-100 overflow-hidden shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    alt="Modern Architecture"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CONTENT SIDE */}
          <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h2 className="text-primary text-xs font-bold uppercase tracking-[0.3em]">
                The Payback Advantage
              </h2>

              <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black text-dark leading-tight">
                Why Choose Our <br className="hidden sm:block" /> Home Loans?
              </h3>

              <p className="text-gray-500 text-sm sm:text-base lg:text-lg leading-relaxed">
                We don't just provide loans; we provide a roadmap to your new home.
                Our experts navigate the complex banking world to find the perfect fit for you.
              </p>
            </div>

            {/* FEATURES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
              {[
                { title: "Zero Service Fee", desc: "No hidden charges or upfront consulting fees." },
                { title: "Doorstep Service", desc: "Document collection at your home or office." },
                { title: "Pre-Approved Offers", desc: "Exclusive deals from top-tier nationalized banks." },
                { title: "End-to-End Support", desc: "From application to final property legal check." },
                { title: "Balance Transfer", desc: "Reduce your existing EMI by switching to better rates." },
                { title: "Expert Legal Advice", desc: "Technical & Legal verification by professionals." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                    <CheckCircle2 size={14} className="text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm sm:text-base mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default HomeLoan;
