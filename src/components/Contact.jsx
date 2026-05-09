import { useState, useEffect, useRef } from "react";
import services from "../data/services";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    treatment: "",
    date: "",
    message: "",
  });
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `New Appointment Request:
Name: ${formData.name}
Phone: ${formData.phone}
Treatment: ${formData.treatment}
Date: ${formData.date}
Message: ${formData.message || "N/A"}`;

    const url = `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const inputClasses =
    "w-full bg-clinic-card border border-clinic-gold/15 rounded-xl px-5 py-3.5 text-clinic-text placeholder-clinic-muted/50 focus:outline-none focus:border-clinic-gold/50 focus:ring-1 focus:ring-clinic-gold/20 transition-all duration-300 text-sm";

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-clinic-black overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-clinic-gold/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-clinic-gold text-xs tracking-[0.3em] uppercase font-sans">
            Get In Touch
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-clinic-text mt-4">
            CONTACT & <span className="text-clinic-gold">APPOINTMENT</span>
          </h2>
          <div className="w-16 h-[2px] bg-clinic-gold mt-6 mx-auto" />
        </div>

        <div className={`grid lg:grid-cols-2 gap-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Left – Info */}
          <div>
            <h3 className="font-serif text-3xl text-clinic-text mb-8">
              VISIT <span className="text-clinic-gold">US</span>
            </h3>

            <div className="space-y-6 mb-8">
              {/* Address */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-clinic-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-clinic-text font-medium mb-1">Address</h4>
                  <p className="text-clinic-muted text-sm leading-relaxed">
                    Kaizen Physiotherapy Clinic<br />
                    Shop No 18, Devesh Business Center,<br />
                    Chowk, Vishrant Society,<br />
                    Near Suyog Diagnostic, Vishrantwadi,<br />
                    Pune – 411015, Maharashtra, India.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-clinic-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-clinic-gold">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-clinic-text font-medium mb-1">Phone / WhatsApp</h4>
                  <a
                    href="tel:+919876543210"
                    className="text-clinic-gold hover:text-clinic-gold-light transition-colors duration-300 text-sm"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-10">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 px-6 py-3.5 border border-clinic-gold/30 text-clinic-gold rounded-full text-sm hover:bg-clinic-gold/10 transition-all duration-300 min-h-[48px]"
              >
                📞 Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-clinic-gold text-clinic-black rounded-full text-sm font-semibold hover:bg-clinic-gold-light transition-all duration-300 min-h-[48px]"
              >
                💬 WhatsApp Us
              </a>
            </div>

            {/* Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-clinic-gold/10">
              <iframe
                title="Kaizen Physiotherapy Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.9732731804797!2d73.87265907496434!3d18.575231782529124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c12ce3f95ecb%3A0x6b4fb7c70c0c1699!2sVishrantwadi%20Chowk!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(10%) contrast(110%) brightness(85%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full transition-all duration-700 hover:filter-none"
              />
            </div>
          </div>

          {/* Right – Form */}
          <div>
            <div className="bg-clinic-card border border-clinic-gold/10 rounded-2xl p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-clinic-text mb-2">
                Request an <span className="text-clinic-gold">Appointment</span>
              </h3>
              <p className="text-clinic-muted text-sm mb-8">
                Fill in your details and we&apos;ll get back to you via WhatsApp
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-clinic-muted text-xs uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-clinic-muted text-xs uppercase tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="contact-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-treatment" className="block text-clinic-muted text-xs uppercase tracking-wider mb-2">
                    Treatment Interested In *
                  </label>
                  <select
                    id="contact-treatment"
                    name="treatment"
                    required
                    value={formData.treatment}
                    onChange={handleChange}
                    className={`${inputClasses} appearance-none cursor-pointer`}
                  >
                    <option value="" disabled>
                      Select a treatment
                    </option>
                    {services.map((s) => (
                      <option key={s.id} value={s.title} className="bg-clinic-card">
                        {s.title}
                      </option>
                    ))}
                    <option value="General Consultation" className="bg-clinic-card">
                      General Consultation
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-date" className="block text-clinic-muted text-xs uppercase tracking-wider mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="contact-date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-clinic-muted text-xs uppercase tracking-wider mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any additional details..."
                    className={`${inputClasses} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-clinic-gold text-clinic-black font-semibold text-sm tracking-wider uppercase rounded-full hover:bg-clinic-gold-light transition-all duration-500 hover:shadow-lg hover:shadow-clinic-gold/20 min-h-[48px]"
                >
                  Request Appointment
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
