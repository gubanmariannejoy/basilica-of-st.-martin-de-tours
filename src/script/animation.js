import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const festivalCards = document.querySelectorAll('.festival-card');
if (festivalCards.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.set(festivalCards, { y: 32, autoAlpha: 0 });
  ScrollTrigger.batch(festivalCards, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      gsap.to(batch, {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        overwrite: true,
      });
    },
  });
}

document.querySelectorAll('.reveal').forEach((element) => {
  gsap.from(element, {
    y: 35,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 88%',
      once: true,
    },
  });
});

document.querySelectorAll('.scrub-reveal').forEach((element) => {
  gsap.from(element, {
    y: 40,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
      trigger: element,
      start: 'top 92%',
      end: 'top 55%',
      scrub: 1,
    },
  });
});