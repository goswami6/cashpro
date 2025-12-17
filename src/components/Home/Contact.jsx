// src/components/Contact.jsx
import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-gray-50 overflow-hidden py-14 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-24"
    >
      {/* Decorative Circle */}
      <div className="absolute -top-32 -left-32 w-72 h-72 sm:w-96 sm:h-96 bg-primary/5 rounded-full"></div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* ---------- HEADER ---------- */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs sm:text-sm mb-2 sm:mb-3">
            Get In Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-dark tracking-tight">
            Ready to Fuel Your Dreams?
          </h3>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-gray-600">
            Have questions about loans or funding? Our experts are here to help
            you navigate your financial journey.
          </p>
        </div>

        {/* ---------- CONTENT GRID ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 mb-12 sm:mb-16">

          {/* ----- CONTACT INFO ----- */}
          <div className="lg:col-span-4">
            <div className="bg-dark p-6 sm:p-8 lg:p-10 rounded-[32px] sm:rounded-[40px] text-white h-full relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-28 h-28 sm:w-32 sm:h-32 bg-primary/20 rounded-full -mr-14 -mt-14 blur-2xl"></div>

              <h4 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8">
                Contact Information
              </h4>

              <div className="space-y-6 sm:space-y-8">
                {[
                  {
                    icon: Phone,
                    title: "Call Us",
                    value: "+91 99999 XXXXX",
                  },
                  {
                    icon: Mail,
                    title: "Email Us",
                    value: "info@cashpro.in",
                  },
                  {
                    icon: MapPin,
                    title: "Visit Us",
                    value: "Sector 44, Gurgaon, Haryana, India",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 sm:gap-5">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs sm:text-sm uppercase font-bold tracking-wider">
                        {item.title}
                      </p>
                      <p className="text-sm sm:text-base lg:text-lg font-semibold">
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ----- CONTACT FORM ----- */}
          <div className="lg:col-span-8">
            <div className="bg-white p-6 sm:p-8 lg:p-12 rounded-[32px] sm:rounded-[40px] shadow-2xl border border-gray-100 h-full">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {[
                  { label: "Full Name", type: "text", placeholder: "John Doe" },
                  {
                    label: "Email Address",
                    type: "email",
                    placeholder: "john@example.com",
                  },
                ].map((field, idx) => (
                  <div key={idx} className="space-y-1.5 sm:space-y-2">
                    <label className="text-xs sm:text-sm font-bold text-dark ml-1">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all"
                    />
                  </div>
                ))}

                <div className="md:col-span-2 space-y-1.5 sm:space-y-2">
                  <label className="text-xs sm:text-sm font-bold text-dark ml-1">
                    Message
                  </label>
                  <textarea
                    rows="3"
                    placeholder="How can we help?"
                    className="w-full px-5 sm:px-6 py-3.5 sm:py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all resize-none"
                  ></textarea>
                </div>

                <button className="md:col-span-2 w-full py-4 sm:py-5 bg-primary text-white font-black rounded-2xl shadow-lg shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                  <span>Send Inquiry</span>
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* ---------- MAP ---------- */}
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-transparent rounded-[32px] sm:rounded-[40px] blur-xl opacity-50"></div>

          <div className="relative bg-white p-3 sm:p-4 rounded-[32px] sm:rounded-[40px] shadow-2xl border border-gray-100 overflow-hidden h-[300px] sm:h-[380px] lg:h-[450px]">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14030.13404597371!2d77.06847285!3d28.463432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d190059e35925%3A0x6b772b1442c949c!2sSector%2044%2C%20Gurugram%2C%20Haryana%20122003!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin"
              className="w-full h-full rounded-[24px] sm:rounded-[30px]"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>

            {/* Floating Badge (Desktop only) */}
            <div className="hidden md:block absolute bottom-8 left-8 bg-dark/90 backdrop-blur-md text-white p-5 rounded-3xl shadow-2xl border border-white/10 animate-bounce-slow">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                  <MapPin className="text-white w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Our Headquarters</p>
                  <p className="text-xs text-gray-400">
                    Mon–Sat (10AM – 6PM)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ---------- ANIMATION ---------- */}
      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Contact;
