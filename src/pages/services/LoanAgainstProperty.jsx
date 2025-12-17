// src/pages/LoanAgainstProperty.jsx
import React from 'react';
import {
  Building, Landmark, ShieldCheck, Wallet,
  Banknote, Scale, Briefcase, GraduationCap,
  ArrowRight, CheckCircle, Percent, Ruler
} from 'lucide-react';

const lapBenefits = [
  { title: "Low Interest", desc: "Starting at 9.25% - much lower than Personal Loans.", icon: Percent },
  { title: "High Quantum", desc: "Unlock up to 70% of your property's market value.", icon: Banknote },
  { title: "Longer Tenure", desc: "Repayment flexibility for up to 15 years.", icon: Wallet },
  { title: "Easy Transfer", desc: "Transfer existing LAP for better rates & Top-up.", icon: Scale },
];

const propertyTypes = [
  { title: "Residential", desc: "Self-occupied or rented houses & flats.", icon: Building },
  { title: "Commercial", desc: "Offices, shops, and showrooms.", icon: Store }, // Using logically
  { title: "Industrial", desc: "Warehouses and factory lands.", icon: Factory },
];

// Added imports for logic
import { Store, Factory } from 'lucide-react';

const LoanAgainstProperty = () => {
  return (
    <div className="bg-white min-h-screen">

      {/* ================= 1. HERO SECTION (Alignment & Luxury) ================= */}
      <section className="relative pt-22 pb-20 lg:pt-28 lg:pb-32 px-6 overflow-hidden bg-slate-50">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-dark text-white px-4 py-2 rounded-full">
              <ShieldCheck size={16} className="text-primary" />
              <span className="text-[10px] font-black uppercase tracking-widest">Secure Asset Financing</span>
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-dark leading-tight tracking-tighter">
              Turn your Asset
              Into <span className="text-primary italic">Opportunity.</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0">
              Unlock the hidden value of your residential or commercial property with our hassle-free Loan Against Property solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-primary text-white px-10 py-5 rounded-2xl font-black text-lg shadow-2xl shadow-primary/30 hover:-translate-y-1 transition-all">
                Check Loan Value
              </button>
              <button className="bg-white border border-gray-200 text-dark px-10 py-5 rounded-2xl font-black text-lg hover:bg-gray-50 transition-all">
                Talk to Expert
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="
  relative 
  w-full 
  max-w-full 
  rounded-[32px] sm:rounded-[48px] lg:rounded-[60px]
  overflow-hidden 
  shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] 
  border-8 sm:border-12 lg:border-[16px] 
  border-white
">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop"
                alt="Modern Property"
                className="
      w-full 
      h-[280px] sm:h-[360px] md:h-[420px] lg:h-[600px]
      object-cover
    "
              />
            </div>

            {/* Value Badge */}
            <div className="absolute -bottom-10 -right-6 lg:-right-10 bg-dark p-8 rounded-[40px] shadow-2xl hidden md:block border-4 border-white">
              <div className="text-center">
                <p className="text-primary text-4xl font-black">70%</p>
                <p className="text-white text-[10px] font-bold uppercase tracking-widest">LTV Ratio</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. BENEFITS GRID (Minimalist) ================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {lapBenefits.map((b, i) => (
              <div key={i} className="space-y-6 group">

                <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                  <b.icon size={30} />
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-dark">
                  {b.title}
                </h4>

                <p className="text-gray-500 leading-relaxed text-sm font-medium">
                  {b.desc}
                </p>

                <div className="h-1 w-12 bg-gray-100 group-hover:w-full group-hover:bg-primary transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ================= 3. PROPERTY TYPES (Modern Split) ================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-dark 
  rounded-none sm:rounded-[40px] lg:rounded-[60px] 
  mx-0 sm:mx-4 lg:mx-6">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

          {/* HEADER */}
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-12 sm:mb-16 lg:mb-20 gap-6">
            <div className="lg:w-1/2">
              <h2 className="text-primary font-bold uppercase tracking-widest text-xs mb-3">
                Acceptable Assets
              </h2>
              <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white">
                We Fund All Kinds of Properties.
              </h3>
            </div>

            <p className="text-gray-400 lg:w-1/3 text-sm sm:text-base">
              Whether it's the home you live in or the shop you own, your property is
              your biggest financial strength.
            </p>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
            {propertyTypes.map((type, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 p-6 sm:p-8 lg:p-10 
          rounded-[28px] sm:rounded-[36px] lg:rounded-[40px]
          hover:bg-white/10 transition-all text-center"
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/10 rounded-full flex items-center justify-center text-white mx-auto mb-5 sm:mb-6">
                  <type.icon size={28} />
                </div>

                <h4 className="text-xl sm:text-2xl font-black text-white mb-3 sm:mb-4">
                  {type.title}
                </h4>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {type.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ================= 4. USAGE CASES ================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

          {/* LEFT VISUAL GRID */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">

            <div className="space-y-4">
              <div className="h-40 sm:h-48 rounded-[32px] sm:rounded-[40px] bg-primary/10 
          flex items-center justify-center p-6 text-center group 
          hover:bg-primary transition-all duration-500">
                <div className="group-hover:text-white transition-colors">
                  <Briefcase size={28} className="mx-auto mb-2" />
                  <p className="font-bold text-sm sm:text-base">Business Expansion</p>
                </div>
              </div>

              <div className="h-52 sm:h-64 rounded-[32px] sm:rounded-[40px] 
          bg-gray-100 overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1573164060897-42594183e742?q=80&w=400"
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
            </div>

            <div className="space-y-4 pt-6 sm:pt-12">
              <div className="h-52 sm:h-64 rounded-[32px] sm:rounded-[40px] 
          bg-gray-100 overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1523240715639-9a37d6e87f55?q=80&w=400"
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>

              <div className="h-40 sm:h-48 rounded-[32px] sm:rounded-[40px] 
          bg-dark flex items-center justify-center p-6 text-center text-white">
                <div>
                  <GraduationCap size={28} className="mx-auto mb-2 text-primary" />
                  <p className="font-bold text-sm sm:text-base">Child's Education</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8 text-center lg:text-left">
            <h3 className="text-3xl sm:text-4xl lg:text-6xl font-black text-dark leading-tight">
              Freedom to use <br /> funds, Your way.
            </h3>

            <p className="text-gray-500 text-sm sm:text-base lg:text-lg">
              Loan Against Property gives you the freedom to utilize the sanctioned
              amount for any legitimate purpose—personal or professional.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                "Debt Consolidation",
                "Medical Emergencies",
                "Overseas Travel",
                "Equipment Purchase",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-bold text-dark">
                  <CheckCircle size={18} className="text-primary" />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-center lg:justify-start">
              <button className="flex items-center gap-3 bg-dark text-white 
          px-8 sm:px-10 py-4 sm:py-5 rounded-2xl font-black 
          group hover:bg-primary transition-all">
                Start Application
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>


    </div>
  );
};

export default LoanAgainstProperty;