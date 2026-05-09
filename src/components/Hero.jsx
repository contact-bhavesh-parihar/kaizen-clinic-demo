export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-clinic-black" />
      <div className="absolute inset-0 bg-gradient-to-br from-clinic-black via-clinic-dark/50 to-clinic-black" />
      
      {/* Subtle radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-clinic-gold/[0.03] rounded-full blur-3xl" />
      
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(201,169,110,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.3) 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }} />

      {/* Top decorative line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/30 to-transparent" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Pre-heading accent */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in">
          <span className="w-12 h-[1px] bg-clinic-gold/50" />
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Advanced Physiotherapy & Rehabilitation
          </span>
          <span className="w-12 h-[1px] bg-clinic-gold/50" />
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-clinic-text font-light tracking-wider leading-tight animate-fade-in-up">
          MOVEMENT<span className="text-clinic-gold">.</span> RECOVERY
          <span className="text-clinic-gold">.</span> WELLNESS
          <span className="text-clinic-gold">.</span>
        </h1>

        {/* Sub heading */}
        <p className="mt-6 text-lg sm:text-xl text-clinic-text/70 font-sans max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Advanced Physiotherapy & Rehabilitation in Vishrantwadi, Pune
        </p>

        {/* Doctor line */}
        <p className="mt-4 text-sm sm:text-base text-clinic-muted font-sans animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Led by{" "}
          <span className="text-clinic-gold font-medium">
            Expert Physiotherapists
          </span>{" "}
          — Spine Care | Neuro Rehab | Sports Injuries
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <button
            onClick={() => scrollTo("contact")}
            className="group relative px-8 py-4 bg-clinic-gold text-clinic-black font-semibold text-sm tracking-wider uppercase rounded-full overflow-hidden transition-all duration-500 hover:shadow-lg hover:shadow-clinic-gold/20 min-h-[48px] min-w-[200px]"
          >
            <span className="relative z-10">Book Appointment</span>
            <div className="absolute inset-0 bg-clinic-gold-light translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
          <button
            onClick={() => scrollTo("services")}
            className="px-8 py-4 border border-clinic-gold/40 text-clinic-gold text-sm tracking-wider uppercase rounded-full hover:bg-clinic-gold/10 transition-all duration-500 min-h-[48px] min-w-[200px]"
          >
            Explore Treatments
          </button>
        </div>

        {/* Trust bar */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          {[
            "Experienced Professionals",
            "4.9/5 Justdial Rating",
            "Personalised Care Plans",
            "Specialists in PIVD Therapy",
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-clinic-gold rounded-full" />
              <span className="text-clinic-muted text-xs sm:text-sm tracking-wide">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-clinic-black to-transparent" />
      
      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-clinic-muted hover:text-clinic-gold transition-colors duration-300 animate-bounce"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 13l5 5 5-5M7 7l5 5 5-5" />
        </svg>
      </button>
    </section>
  );
}
