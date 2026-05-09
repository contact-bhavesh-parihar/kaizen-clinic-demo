import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "4.9", label: "Patient Rating" },
  { value: "50+", label: "Verified Reviews" },
  { value: "Expert", label: "Physiotherapists" },
  { value: "PIVD", label: "Specialists" },
];

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-clinic-dark overflow-hidden" ref={ref}>
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 border border-clinic-gold/5 rounded-full" />
      <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-32 h-32 border border-clinic-gold/10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Left Content */}
          <div className="flex flex-col h-full justify-center">
            <div>
              <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
                About Us
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4 leading-tight">
                ABOUT KAIZEN
                <br />
                <span className="text-clinic-gold">PHYSIOTHERAPY</span>
              </h2>
              <div className="w-16 h-[2px] bg-clinic-gold mt-6 mb-8" />
              <p className="text-clinic-text/70 leading-relaxed text-base lg:text-lg mb-6">
                Kaizen Physiotherapy is Vishrantwadi's trusted rehabilitation
                center, offering high-quality, personalized care for patients of all ages.
              </p>
              <p className="text-clinic-text/70 leading-relaxed text-base lg:text-lg mb-6">
                Conveniently located in Devesh Business Center, the
                clinic has built a strong reputation across the region with a 4.9 Justdial rating for evidence-based, patient-focused
                physiotherapy care.
              </p>
              <p className="text-clinic-text/70 leading-relaxed text-base lg:text-lg mb-10">
                With modern equipment and a patient-first approach, we
                provide customized treatment plans tailored to each
                individual's unique recovery needs.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-clinic-gold/10">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="font-serif text-3xl xl:text-4xl text-clinic-gold font-light mb-2">
                    {stat.value}
                  </span>
                  <p className="text-clinic-muted text-xs tracking-wider uppercase leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative rounded-2xl overflow-hidden border border-clinic-gold/10 group h-full min-h-[400px] lg:min-h-[600px] shadow-2xl">
            <div className="absolute inset-0 bg-clinic-gold/5 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img 
              src="/kaizen1.webp" 
              alt="Kaizen Physiotherapy Clinic" 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" 
            />
            {/* Elegant overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-clinic-dark/90 via-transparent to-transparent z-10" />
            
            {/* Decorative corner accents */}
            <div className="absolute bottom-8 left-8 z-20 border-l-2 border-b-2 border-clinic-gold/50 w-16 h-16 transition-opacity duration-500 opacity-50 group-hover:opacity-100" />
            <div className="absolute top-8 right-8 z-20 border-r-2 border-t-2 border-clinic-gold/50 w-16 h-16 transition-opacity duration-500 opacity-50 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </section>
  );
}
