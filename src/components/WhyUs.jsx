import { useEffect, useRef, useState } from "react";

const reasons = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
        <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z" />
      </svg>
    ),
    title: "Specialists in PIVD",
    description: "Expert non-surgical treatment for prolapsed intervertebral discs and spine care",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        <path d="M20 9V7h-2v2h-2v2h2v2h2v-2h2V9h-2z" />
      </svg>
    ),
    title: "Qualified Physiotherapists",
    description: "Treated by fully qualified specialists with extensive rehabilitation experience",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
        <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
      </svg>
    ),
    title: "Personalised Therapy",
    description:
      "Customized exercise and recovery programs tailored to your specific needs",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    title: "Accessible Location",
    description:
      "Conveniently located in Devesh Business Center, Vishrantwadi, Pune",
  },
];

export default function WhyUs() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-24 lg:py-32 bg-clinic-black overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Why Choose Us
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            WHY <span className="text-clinic-gold">KAIZEN PHYSIOTHERAPY</span>
          </h2>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        {/* Cards */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {reasons.map((reason, i) => (
            <div
              key={i}
              className="group relative bg-clinic-card border border-clinic-gold/10 rounded-2xl p-8 text-center hover:border-clinic-gold/30 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-clinic-gold/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto rounded-full bg-clinic-gold/10 flex items-center justify-center mb-5 group-hover:bg-clinic-gold/20 transition-colors duration-500">
                  {reason.icon}
                </div>
                <h3 className="font-serif text-lg text-clinic-text mb-3 group-hover:text-clinic-gold transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-clinic-muted text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
