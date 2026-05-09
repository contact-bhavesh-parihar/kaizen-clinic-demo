import { useEffect, useRef, useState } from "react";
import services from "../data/services";

function ServiceCard({ service, index }) {
  return (
    <div
      className="group relative bg-clinic-card border border-clinic-gold/10 rounded-2xl p-8 hover:border-clinic-gold/30 transition-all duration-500 overflow-hidden"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-clinic-gold/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Bottom accent border */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-clinic-gold/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

      <div className="relative z-10">
        {/* Icon */}
        <div className="w-14 h-14 rounded-xl bg-clinic-gold/10 flex items-center justify-center mb-6 group-hover:bg-clinic-gold/20 transition-colors duration-500">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            className="text-clinic-gold"
            fill="currentColor"
          >
            <path d={service.icon} />
          </svg>
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl text-clinic-text group-hover:text-clinic-gold transition-colors duration-300 mb-3">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-clinic-muted text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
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
    <section id="services" className="relative py-24 lg:py-32 bg-clinic-dark overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      {/* Decorative */}
      <div className="absolute -left-32 bottom-32 w-64 h-64 border border-clinic-gold/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Our Services
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            OUR <span className="text-clinic-gold">TREATMENTS</span>
          </h2>
          <p className="text-clinic-muted mt-4 text-base max-w-lg mx-auto">
            Comprehensive skin and hair care — medical to cosmetic
          </p>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        {/* Grid */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
