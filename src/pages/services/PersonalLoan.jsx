// src/pages/PersonalLoan.jsx
import React from 'react';
import { 
  Zap, ShieldCheck, CreditCard, UserCheck, 
  Wallet, HeartPulse, Plane, GraduationCap, 
  ArrowRight, Sparkles, CheckCircle 
} from 'lucide-react';

const purposes = [
  { title: "Medical", icon: HeartPulse, color: "text-red-500", bg: "bg-red-50" },
  { title: "Wedding", icon: Sparkles, color: "text-purple-500", bg: "bg-purple-50" },
  { title: "Travel", icon: Plane, color: "text-blue-500", bg: "bg-blue-50" },
  { title: "Education", icon: GraduationCap, color: "text-amber-500", bg: "bg-amber-50" },
];

const benefits = [
  { title: "No Collateral", desc: "No need to pledge any gold or property.", icon: ShieldCheck },
  { title: "Minimal Docs", desc: "Just PAN, Aadhaar and 3 months bank statement.", icon: FileText }, // Added FileText logically
  { title: "Quick Payout", desc: "Money in your account within 24-48 hours.", icon: Zap },
  { title: "Flexible Tenure", desc: "Choose repayment from 12 to 60 months.", icon: Wallet },
];

// Note: Using Lucide's FileText for consistency
import { FileText } from 'lucide-react';

const PersonalLoan = () => {
  return (
    <div className="bg-white min-h-screen">
      
      {/* ================= 1. HERO SECTION (Alignment Focus) ================= */}
      <section className="relative pt-22 pb-20 lg:pt-28 lg:pb-32 px-6 overflow-hidden bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-white to-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
              <Zap size={16} className="fill-current" />
              <span className="text-xs font-black uppercase tracking-[0.2em]">Instant Cash Solution</span>
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-dark leading-[0.9] tracking-tighter">
              Money when you <br />
              <span className="text-primary italic">need it most.</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-500 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Get unsecured personal loans up to ₹40 Lakhs with minimal documentation and lightning-fast approval.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button className="bg-dark text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-primary transition-all shadow-2xl shadow-dark/20 flex items-center gap-3 group">
                Apply Instantly <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:w-1/2 relative w-full">
            <div className="relative z-10 rounded-[50px] overflow-hidden border-[12px] border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1579621970795-87f9ac75d6d1?q=80&w=2070&auto=format&fit=crop" 
                alt="Personal Finance" 
                className="w-full h-[400px] lg:h-[550px] object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -top-10 -right-6 lg:-right-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-50 z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <UserCheck size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Approval Rate</p>
                  <p className="text-2xl font-black text-dark text-primary">99.2%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. PURPOSE GRID ================= */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-black text-dark">One Loan, Many Reasons.</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {purposes.map((p, i) => (
            <div key={i} className={`${p.bg} p-8 rounded-[40px] text-center group hover:scale-105 transition-all duration-500 cursor-pointer`}>
              <div className={`${p.color} mb-4 flex justify-center transform group-hover:rotate-12 transition-transform`}>
                <p.icon size={48} strokeWidth={1.5} />
              </div>
              <h4 className="text-xl font-black text-dark">{p.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 3. BENEFITS (Modern Cards) ================= */}
      <section className="py-24 bg-gray-50 rounded-[60px] mx-6">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {benefits.map((b, i) => (
              <div key={i} className="space-y-4">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-primary">
                  <b.icon size={30} />
                </div>
                <h4 className="text-2xl font-black text-dark">{b.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 4. ELIGIBILITY SECTION ================= */}
      <section className="py-32 container mx-auto px-6">
        <div className="bg-dark rounded-[60px] p-10 lg:p-20 flex flex-col lg:flex-row items-center gap-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
          
          <div className="lg:w-1/2 relative z-10 text-white">
            <h3 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">Simple Eligibility <br />Criteria.</h3>
            <div className="space-y-6">
              {[
                "Age: 21 to 58 years",
                "Minimum Monthly Salary: ₹25,000",
                "Employment: Salaried or Self-Employed",
                "Work Experience: Min 1 year (6 months with current employer)"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4">
                  <CheckCircle className="text-primary" size={24} />
                  <span className="text-lg text-gray-300 font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full bg-white/5 backdrop-blur-xl rounded-[40px] p-8 lg:p-12 border border-white/10 relative z-10">
            <h4 className="text-2xl font-black text-white mb-6">Required Documents</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-primary font-bold text-xs uppercase">Identity</p>
                <p className="text-gray-300 text-sm">Aadhaar Card, PAN Card</p>
              </div>
              <div className="space-y-2">
                <p className="text-primary font-bold text-xs uppercase">Income</p>
                <p className="text-gray-300 text-sm">3 Months Salary Slips</p>
              </div>
              <div className="space-y-2">
                <p className="text-primary font-bold text-xs uppercase">Banking</p>
                <p className="text-gray-300 text-sm">6 Months Bank Statement</p>
              </div>
              <div className="space-y-2">
                <p className="text-primary font-bold text-xs uppercase">Address</p>
                <p className="text-gray-300 text-sm">Utility Bill / Rent Agreement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PersonalLoan;