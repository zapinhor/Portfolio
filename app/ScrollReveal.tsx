"use client";

import { useEffect } from "react";

const formatNumber = (value: number) => value.toLocaleString("pt-BR");

function countUp(element: HTMLElement) {
  const end = Number(element.dataset.count);
  if (!Number.isFinite(end) || element.dataset.counted) return;
  element.dataset.counted = "1";
  /* Update the existing text node so the language toggle keeps the final value as the original text. */
  const node = element.firstChild instanceof Text ? element.firstChild : element.appendChild(document.createTextNode(""));
  const start = performance.now();
  const duration = 1400;
  const tick = (now: number) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.data = formatNumber(Math.round(end * eased));
    if (progress < 1) requestAnimationFrame(tick);
  };
  node.data = formatNumber(0);
  requestAnimationFrame(tick);
}

export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.classList.add("motion-ready");

    /* Small stagger between sibling reveals (cards, project entries, service items). */
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    elements.forEach((element) => {
      const parent = element.parentElement;
      if (!parent) return;
      const siblings = Array.from(parent.children).filter((child) => child.hasAttribute("data-reveal"));
      const index = siblings.indexOf(element);
      if (index > 0) element.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 0.08}s`);
    });

    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

    /* Header and reading progress. */
    const header = document.querySelector<HTMLElement>(".header");
    const progress = document.querySelector<HTMLElement>(".scroll-progress");
    const dock = document.querySelector<HTMLElement>(".contact-dock");
    const contact = document.querySelector<HTMLElement>("#contato");
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? window.scrollY / max : 0;
        progress?.style.setProperty("--progress", ratio.toFixed(4));
        header?.classList.toggle("is-scrolled", window.scrollY > 24);
        /* Quick contact appears after the hero and steps aside at the contact section. */
        const contactTop = contact ? contact.getBoundingClientRect().top : Infinity;
        dock?.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6 && contactTop > window.innerHeight * 0.85);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          countUp(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach((counter) => counterObserver.observe(counter));

    return () => {
      observer.disconnect();
      counterObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
