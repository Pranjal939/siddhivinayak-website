import React, { useState, useEffect, useCallback } from 'react';
import './BannerSlider.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1605792657660-596af9009e82?w=1400&q=80',
    title: 'Leading Chemical Solutions',
    subtitle: 'Trusted by global industry leaders for over 10 years',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1400&q=80',
    title: 'Innovation in Chemistry',
    subtitle: 'Advanced technological offerings from industry leaders worldwide',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1587613868043-96a01555dd99?w=1400&q=80',
    title: 'Global Presence, Local Trust',
    subtitle: '5000+ customers across 10+ global branches',
  },
];

const BannerSlider = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 900);
  }, [animating]);

  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const next = useCallback(() => goTo((current + 1) % slides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className="slider" id="home">
      <div
        className="slides-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="slide"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="slide-overlay" />
          </div>
        ))}
      </div>

      {/* Content — always on top, animated per slide */}
      <div className="slide-content" key={current}>
        <span className="slide-tag">Shiddhivinayak Enterprise</span>
        <h1 className="slide-title">{slides[current].title}</h1>
        <p className="slide-sub">{slides[current].subtitle}</p>
        <div className="slide-actions">
          <a href="#about" className="slide-btn primary">Discover More</a>
          <a href="#contact" className="slide-btn outline">Contact Us</a>
        </div>
      </div>

      {/* Arrows */}
      <button className="slider-arrow left" onClick={prev} aria-label="Previous">
        <i className="fas fa-chevron-left"></i>
      </button>
      <button className="slider-arrow right" onClick={next} aria-label="Next">
        <i className="fas fa-chevron-right"></i>
      </button>

      {/* Dots */}
      <div className="slider-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${idx === current ? 'active' : ''}`}
            onClick={() => goTo(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
