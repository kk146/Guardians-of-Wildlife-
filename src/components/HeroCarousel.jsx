import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight, FaArrowRight } from 'react-icons/fa';

export default function HeroCarousel({ slides }) {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6500);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const active = slides[current];

  return (
    <section
      aria-label="Featured Wildlife Initiatives Carousel"
      className="relative overflow-hidden rounded-3xl bg-forest-900 text-white shadow-xl"
    >
      <div className="relative h-[460px] sm:h-[520px] w-full">
        <img
          src={active.image}
          alt={active.title}
          className="h-full w-full object-cover opacity-55 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/95 via-forest-900/75 to-transparent" />

        <div className="absolute inset-0 flex items-center">
          <div className="max-w-2xl px-6 sm:px-12 lg:px-16">
            <span className="inline-block rounded-full bg-forest-500/25 border border-forest-300/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-forest-100">
              {active.badge}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              {active.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-forest-100/90">
              {active.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to={active.primaryCta.to} className="btn-primary bg-forest-500 hover:bg-forest-400 text-forest-900 font-bold">
                {active.primaryCta.label}
                <FaArrowRight aria-hidden="true" />
              </Link>
              <Link
                to={active.secondaryCta.to}
                className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                {active.secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/60"
        >
          <FaChevronLeft />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/60"
        >
          <FaChevronRight />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === current ? 'w-8 bg-forest-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
