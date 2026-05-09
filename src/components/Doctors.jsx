import { useEffect, useRef, useState } from "react";
import doctors from "../data/doctors";

function DoctorCard({ doctor, index }) {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const isEven = index % 2 === 0;

  return (
    <div
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center group`}
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      {/* Image Side */}
      <div className="w-full lg:w-1/2 xl:w-5/12">
        <div className="relative rounded-2xl overflow-hidden border border-clinic-gold/10 p-3 bg-clinic-card hover:border-clinic-gold/30 transition-colors duration-500 shadow-2xl">
          <div className="relative rounded-xl overflow-hidden bg-clinic-black">
             {doctor.image ? (
               <img 
                 src={doctor.image} 
                 alt={`${doctor.name} Cabin`} 
                 className="w-full h-auto object-contain transform group-hover:scale-105 transition-transform duration-1000" 
               />
             ) : (
               <div className="w-full aspect-[2/3] bg-clinic-black" />
             )}
          </div>
          {/* Subtle decorative accents */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-clinic-gold/50 m-2 transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-clinic-gold/50 m-2 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" />
        </div>
      </div>

      {/* Content Side */}
      <div className="w-full lg:w-1/2 xl:w-7/12 flex flex-col justify-center">
        {/* Avatar & Name */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-clinic-black border-2 border-clinic-gold/40 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(212,175,55,0.15)] overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-clinic-gold/20 to-transparent flex items-center justify-center">
              <span className="font-serif text-clinic-gold text-2xl font-semibold">
                {doctor.initials}
              </span>
            </div>
          </div>
          <div className="pt-2 sm:pt-0">
            <h3 className="font-serif text-3xl lg:text-4xl text-clinic-text">
              {doctor.name}
            </h3>
            <p className="text-clinic-gold/80 text-sm mt-2 font-medium tracking-wide">{doctor.designation}</p>
            <span className="inline-block mt-3 text-clinic-gold text-xs tracking-[0.15em] uppercase bg-clinic-gold/10 border border-clinic-gold/20 px-4 py-1.5 rounded-full">
              {doctor.tag}
            </span>
          </div>
        </div>

        {/* Bio */}
        <div className="relative">
          <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-clinic-gold/50 to-transparent rounded-full hidden sm:block" />
          <p className="text-clinic-text/70 leading-relaxed text-base lg:text-lg mb-10 sm:pl-4">
            {doctor.bio}
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => scrollTo("contact")}
          className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent hover:bg-clinic-gold border border-clinic-gold/50 hover:border-clinic-gold text-clinic-gold hover:text-clinic-black text-sm tracking-widest uppercase rounded-full transition-all duration-500 w-fit group/btn"
        >
          {doctor.cta}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover/btn:translate-x-1 transition-transform">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function Doctors() {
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
    <section id="doctors" className="relative py-24 lg:py-32 bg-clinic-black overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Our Experts
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            MEET OUR <span className="text-clinic-gold">EXPERTS</span>
          </h2>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        {/* Doctor Cards */}
        <div className={`flex flex-col gap-24 lg:gap-32 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {doctors.map((doctor, i) => (
            <DoctorCard key={doctor.id} doctor={doctor} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
