import '@fontsource-variable/newsreader';
import '@fontsource-variable/inter-tight';
import '@fontsource/space-mono/400.css';
import '@fontsource/mrs-saint-delafield/400.css';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) document.documentElement.classList.add('js-motion');
const lenis = new Lenis({
  autoRaf: false,
  smoothWheel: !reduceMotion,
  syncTouch: false,
  lerp: 0.085,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav?.classList.toggle('is-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
  });
});

const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
entrance
  .fromTo('.hero-greeting', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 })
  .fromTo('.title-line > span', { yPercent: 115 }, { yPercent: 0, duration: 0.72, stagger: 0.08 }, '-=0.16')
  .fromTo('.hero-lead, .work-button', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, '-=0.35')
  .fromTo('.hero-signoff', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.18');

if (reduceMotion) {
  entrance.progress(1);
}

document.querySelectorAll('[data-story]').forEach((section) => {
  const content = section.querySelector('.section-wrap');
  if (!content) return;

  if (!reduceMotion) {
    const previous = section.previousElementSibling;
    const curve = section.querySelector('.section-curve');
    const transition = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'top top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    if (curve) {
      transition.fromTo(curve, { yPercent: 100 }, { yPercent: 0, ease: 'none' }, 0);
    }
    transition.fromTo(content, { y: 30, opacity: 0.84 }, { y: 0, opacity: 1, ease: 'none' }, 0);
    if (previous?.classList.contains('page-section')) {
      transition.fromTo(previous,
        { scale: 1, '--story-shade': 0.1 },
        {
          scale: 0.92,
          '--story-shade': 0.28,
          ease: 'none',
        },
        0,
      );
    }

    if (!section.classList.contains('projects-section')) {
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * 0.08)}`,
          pin: section,
          pinSpacing: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
        .fromTo(content, { scale: 0.985 }, { scale: 1, ease: 'none' })
        .to(section, { '--story-shade': 0.1, duration: 1, ease: 'none' }, 0);
    }
  }

  section.dataset.storyReady = 'true';
});

const projectSection = document.querySelector('.projects-section');
const projectTrack = document.querySelector('.project-grid');
const projectWrap = document.querySelector('.projects-wrap');

if (projectSection && projectTrack && projectWrap && !reduceMotion && window.innerWidth > 760) {
  gsap.to(projectTrack, {
    x: () => Math.min(0, window.innerWidth - projectTrack.scrollWidth - 40),
    ease: 'none',
    scrollTrigger: {
      trigger: projectSection,
      start: 'top top',
      end: () => `+=${window.innerHeight}`,
      pin: projectWrap,
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
}

if (projectSection && projectTrack && projectWrap && !reduceMotion && window.innerWidth <= 760) {
  gsap.to(projectTrack, {
    x: () => Math.min(0, projectWrap.clientWidth - projectTrack.scrollWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: projectSection,
      start: 'top top',
      end: () => `+=${window.innerHeight}`,
      pin: projectSection,
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
}

const progress = document.querySelector('.scroll-progress');
if (progress) {
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
  });
}

const hero = document.querySelector('.hero');
const canvas = document.querySelector('#ring-canvas');

if (hero && canvas && !reduceMotion) {
  const imagePaths = [
    '/assets/dropout-light.webp',
    '/assets/dropout-dark.webp',
    '/assets/resumeai-interface.webp',
    '/assets/asha-copilot.webp',
    '/assets/kinetic-armor.webp',
  ];

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.setSize(hero.clientWidth, hero.clientHeight, false);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(54, hero.clientWidth / hero.clientHeight, 0.1, 100);
  camera.position.set(0, 0.15, 0);
  const ring = new THREE.Group();
  scene.add(ring);

  const textureLoader = new THREE.TextureLoader();
  const screenMaterials = imagePaths.map((path) => {
    const texture = textureLoader.load(path);
    texture.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({
      map: texture,
      color: 0x68707c,
      transparent: true,
      opacity: 0.43,
      side: THREE.DoubleSide,
    });
  });

  const screenGeometry = new THREE.PlaneGeometry(3.35, 1.92, 12, 1);
  const positions = screenGeometry.attributes.position;
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    positions.setZ(i, -0.12 * (1 - (x * x) / 2.81));
  }
  screenGeometry.computeVertexNormals();

  const radius = window.innerWidth < 700 ? 5.3 : 7.2;
  for (let i = 0; i < 8; i += 1) {
    const angle = (i / 8) * Math.PI * 2;
    const screen = new THREE.Mesh(screenGeometry, screenMaterials[i % screenMaterials.length]);
    screen.position.set(Math.sin(angle) * radius, 0.15 + Math.cos(angle * 2) * 0.22, -Math.cos(angle) * radius);
    screen.rotation.y = -angle;
    ring.add(screen);
  }

  const resize = () => {
    const width = hero.clientWidth;
    const height = hero.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  window.addEventListener('resize', resize, { passive: true });

  let visible = true;
  let frame = 0;
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) render();
    if (!visible && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }, { threshold: 0.01 });
  visibility.observe(hero);

  const render = () => {
    if (!visible) return;
    ring.rotation.y += 0.00042;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  };
  render();
}

window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});
