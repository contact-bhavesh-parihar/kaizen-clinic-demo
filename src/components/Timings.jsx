import { useEffect, useRef, useState } from "react";

export default function Timings() {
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
    <section id="timings" className="relative py-24 lg:py-32 bg-clinic-dark overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Visit Information
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            TIMINGS & <span className="text-clinic-gold">FEES</span>
          </h2>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        {/* Cards */}
        <div className={`grid md:grid-cols-2 gap-8 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Timings Card */}
          <div className="group relative bg-clinic-card border border-clinic-gold/10 rounded-2xl overflow-hidden hover:border-clinic-gold/25 transition-all duration-500">
            <div className="h-1 bg-gradient-to-r from-clinic-gold/50 via-clinic-gold to-clinic-gold/50" />
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-clinic-gold/10 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-clinic-text">
                  Clinic Hours
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-clinic-gold/10">
                  <span className="text-clinic-text/80 font-medium">Monday – Saturday</span>
                </div>
                <div className="pl-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-clinic-muted text-sm">Morning</span>
                    <span className="text-clinic-gold font-medium text-sm">10:00 AM – 1:00 PM</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-clinic-muted text-sm">Evening</span>
                    <span className="text-clinic-gold font-medium text-sm">6:00 PM – 9:00 PM</span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-3 border-t border-clinic-gold/10">
                  <span className="text-clinic-text/80 font-medium">Sunday</span>
                  <span className="text-clinic-gold font-medium text-sm">11:00 AM – 12:00 PM</span>
                </div>
              </div>

              <p className="text-clinic-muted text-xs mt-6 leading-relaxed">
                Timings and fees are subject to change. Please call or WhatsApp
                to confirm your slot.
              </p>
            </div>
          </div>

          {/* Fee Card */}
          <div className="group relative bg-clinic-card border border-clinic-gold/10 rounded-2xl overflow-hidden hover:border-clinic-gold/25 transition-all duration-500">
            <div className="h-1 bg-gradient-to-r from-clinic-gold/50 via-clinic-gold to-clinic-gold/50" />
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-clinic-gold/10 flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
                    <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-clinic-text">
                  Consultation Fee
                </h3>
              </div>

              <div className="text-center py-8">
                <span className="text-clinic-muted text-sm uppercase tracking-wider">Starting from</span>
                <div className="mt-2 flex items-baseline justify-center gap-1">
                  <span className="font-serif text-6xl text-clinic-gold font-light">₹500</span>
                </div>
              </div>

              <p className="text-clinic-text/60 text-sm leading-relaxed text-center">
                Prior appointment recommended. Walk-in patients accommodated
                subject to availability.
              </p>

              <div className="mt-8 flex gap-3">
                <a
                  href="tel:+919876543210"
                  className="flex-1 flex items-center justify-center gap-2 py-3 border border-clinic-gold/30 text-clinic-gold rounded-full text-sm hover:bg-clinic-gold/10 transition-all duration-300 min-h-[48px]"
                >
                  📞 Call
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-clinic-gold text-clinic-black rounded-full text-sm font-semibold hover:bg-clinic-gold-light transition-all duration-300 min-h-[48px]"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
