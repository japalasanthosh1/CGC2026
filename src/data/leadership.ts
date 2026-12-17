export interface LeaderLogo {
  name: string;
  src?: string;
  tag: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  credentials: string;
  linkedin: string;
  avatar: string;
  accent: "blue" | "green";
  logos: LeaderLogo[];
}

export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  {
    id: "santhosh-japala",
    name: "Santhosh Japala",
    role: "Founder & Conference Chair",
    credentials: "Apprentice, DRDO · Common Ground",
    linkedin: "https://www.linkedin.com/in/santhoshjapala/",
    avatar: "/assets/founders/santhosh-japala.png",
    accent: "blue",
    logos: [
      { name: "DRDO", tag: "Apprentice" },
      { name: "Common Ground", src: "/assets/common-ground-logo.png", tag: "Founder & Chair" },
    ],
  },
  {
    id: "guna-abhiram-bondada",
    name: "Guna Abhiram Bondada",
    role: "Co-founder",
    credentials: "Senior AI Engineer, Teradata · Former Microsoft",
    linkedin: "https://www.linkedin.com/in/guna-abhiram-bondada/",
    avatar: "/assets/founders/guna-abhiram.jpg",
    accent: "green",
    logos: [
      { name: "Teradata", src: "/assets/affiliations/teradata.svg", tag: "Senior AI Engineer" },
      { name: "Microsoft", src: "/assets/affiliations/microsoft.png", tag: "Former" },
    ],
  },
];
