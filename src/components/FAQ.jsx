import { useState, useEffect, useRef } from "react";
import faqs from "../data/faqs";

function FAQItem({ faq, isOpen, onClick }) {
  return (
    <div className="border border-clinic-gold/10 rounded-xl overflow-hidden hover:border-clinic-gold/20 transition-all duration-300">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
      >
        <span
          className={`font-sans text-base pr-4 transition-colors duration-300 ${
            isOpen ? "text-clinic-gold" : "text-clinic-text/80"
          } group-hover:text-clinic-gold`}
        >
          {faq.question}
        </span>
        <span
          className={`text-clinic-gold flex-shrink-0 transition-transform duration-500 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </span>
      </button>
      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-5 pt-0">
          <div className="w-full h-[1px] bg-clinic-gold/10 mb-4" />
          <p className="text-clinic-muted text-sm leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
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

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 lg:py-32 bg-clinic-black overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            FAQ
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            FREQUENTLY ASKED{" "}
            <span className="text-clinic-gold">QUESTIONS</span>
          </h2>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        {/* FAQ Items */}
        <div className={`space-y-4 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => toggleFAQ(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
