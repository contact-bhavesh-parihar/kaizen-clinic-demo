import { useEffect, useRef, useState } from "react";
import testimonials from "../data/testimonials";

function StarRating({ rating }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={i < rating ? "#c9a96e" : "#333"}
          className="transition-colors duration-300"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  return (
    <div className="group relative bg-clinic-card border border-clinic-gold/10 rounded-2xl p-8 hover:border-clinic-gold/25 transition-all duration-500 overflow-hidden flex flex-col">
      {/* Quote icon */}
      <div className="mb-5">
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="text-clinic-gold/30"
        >
          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
        </svg>
      </div>

      <StarRating rating={testimonial.rating} />

      <p className="text-clinic-text/70 leading-relaxed mt-4 mb-6 text-sm lg:text-base italic flex-grow">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      <div className="flex items-center gap-3 pt-4 border-t border-clinic-gold/10">
        <div className="w-8 h-8 rounded-full bg-clinic-gold/10 flex items-center justify-center">
          <span className="text-clinic-gold text-xs font-semibold">
            {testimonial.patient.charAt(0)}
          </span>
        </div>
        <span className="text-clinic-muted text-sm">— {testimonial.patient}</span>
      </div>
    </div>
  );
}

export default function Testimonials() {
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
    <section id="testimonials" className="relative py-24 lg:py-32 bg-clinic-dark overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Patient Reviews
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            WHAT PATIENTS <span className="text-clinic-gold">SAY</span>
          </h2>
          <p className="text-clinic-muted mt-4 text-base max-w-lg mx-auto">
            Highly rated across leading healthcare platforms
          </p>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        {/* Testimonial Cards */}
        <div className={`grid md:grid-cols-3 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        {/* Trust Strip */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-clinic-card/50 border border-clinic-gold/10 rounded-full px-8 py-4">
            <span className="text-clinic-muted text-sm">
              Rated <span className="text-clinic-gold font-medium">4.9/5</span> on Justdial
            </span>
            <span className="text-clinic-gold/30">·</span>
            <span className="text-clinic-muted text-sm">
              <span className="text-clinic-gold font-medium">50+</span> Verified Ratings
            </span>
            <span className="text-clinic-gold/30">·</span>
            <span className="text-clinic-muted text-sm">
              <span className="text-clinic-gold font-medium">100%</span> Patient Satisfaction
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
