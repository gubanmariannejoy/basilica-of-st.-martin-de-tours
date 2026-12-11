import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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