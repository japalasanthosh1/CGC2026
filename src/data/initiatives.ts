export interface Initiative {
  slug: string;
  title: string;
  status: "Upcoming Conference" | "Active Student Initiative";
  summary: string;
  href: string;
  accent: "blue" | "green";
}

export const UPCOMING_INITIATIVES: Initiative[] = [
  {
    slug: "vision-2027",
    title: "Common Ground Vision 2027",
    status: "Upcoming Conference",
    summary:
      "A conference bringing software engineers, founders, and enterprise leaders together in Hyderabad.",
    href: "/initiatives/vision-2027",
    accent: "blue",
  },
  {
    slug: "first-wave-2027",
    title: "First Wave 2027",
    status: "Active Student Initiative",
    summary:
      "Common Ground’s initiative partnering directly with students on AI product engineering.",
    href: "/initiatives/first-wave-2027",
    accent: "green",
  },
];
