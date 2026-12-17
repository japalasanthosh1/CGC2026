"use client";

import { useEffect, useRef, useState } from "react";

const topics = [
  { label: "Community", id: "community" },
  { label: "Campus programmes", id: "campus-programmes" },
  { label: "Partnerships", id: "partnerships" },
  { label: "Conferences", id: "motion" },
  { label: "Q&A", id: "questions" },
];

export function HomeTopicNav() {
  const [active, setActive] = useState("");
  const rail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (current) setActive(current.target.id);
    }, { rootMargin: "-23% 0px -75% 0px" });
    topics.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = rail.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!list || !link || list.scrollWidth <= list.clientWidth) return;
    list.scrollLeft = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
  }, [active]);

  return (
    <nav className="cg-topic-nav" aria-label="On this page">
      <div className="container cg-topic-rail" ref={rail}>
        {topics.map(({ label, id }) => (
          <a href={`#${id}`} key={id} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
