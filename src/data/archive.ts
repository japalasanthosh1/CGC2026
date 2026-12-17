export type ArchiveCategory =
  | "Keynotes and speakers"
  | "Panel discussions"
  | "Audience"
  | "Networking"
  | "Conference environment"
  | "Team and execution";

export interface ArchivePhoto {
  id: string;
  order: number;
  year: 2026;
  conference: "Hyderabad 2026";
  category: ArchiveCategory;
  alt: string;
  caption: string;
  featuredHome: boolean;
  isPortrait: boolean;
  src480: string;
  src960: string;
  src1440: string;
  width: number;
  height: number;
  originalFile: string;
}

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  "Keynotes and speakers",
  "Panel discussions",
  "Audience",
  "Networking",
  "Conference environment",
  "Team and execution",
];

export const ARCHIVE_PHOTOS: ArchivePhoto[] = [
  {
    id: "hyderabad-2026-auditorium-full",
    order: 1,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Conference environment",
    alt: "Main auditorium at Microsoft IDC Hyderabad during Common Ground 2026.",
    caption: "Main auditorium, Microsoft IDC Hyderabad",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-auditorium-full-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-auditorium-full-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-auditorium-full-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443474091_4164dd00.jpg",
  },
  {
    id: "hyderabad-2026-keynote-session",
    order: 3,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Keynotes and speakers",
    alt: "Keynote speaker presenting in front of slides at Microsoft IDC Hyderabad.",
    caption: "Keynote session on stage",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-keynote-session-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-keynote-session-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-keynote-session-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443473971_918fd73d.jpg",
  },
  {
    id: "hyderabad-2026-industry-panel",
    order: 4,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Panel discussions",
    alt: "Five panelists seated on stage at Microsoft IDC Hyderabad.",
    caption: "Industry panel on stage",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-industry-panel-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-industry-panel-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-industry-panel-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443473921_43377fe1.jpg",
  },
  {
    id: "hyderabad-2026-moderated-panel",
    order: 5,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Panel discussions",
    alt: "Panel moderator speaking with five panelists at Microsoft IDC Hyderabad.",
    caption: "Panel Q&A with moderator",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-moderated-panel-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-moderated-panel-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-moderated-panel-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443473950_daba4cad.jpg",
  },
  {
    id: "hyderabad-2026-speaker-engagement",
    order: 6,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Audience",
    alt: "Speaker in conversation with seated attendees at Microsoft IDC Hyderabad.",
    caption: "Speaker and audience exchange",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-speaker-engagement-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-speaker-engagement-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-speaker-engagement-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443467447_b1f625e5.jpg",
  },
  {
    id: "hyderabad-2026-audience-qa",
    order: 7,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Networking",
    alt: "Attendees holding microphones during auditorium Q&A at Microsoft IDC Hyderabad.",
    caption: "Audience Q&A on the floor",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-audience-qa-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-audience-qa-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-audience-qa-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443473864_0eccc0dc.jpg",
  },
  {
    id: "hyderabad-2026-cohosts-speaking",
    order: 9,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Keynotes and speakers",
    alt: "Two speakers at the stage lectern at Microsoft IDC Hyderabad.",
    caption: "Co-hosts on stage",
    featuredHome: true,
    isPortrait: true,
    src480: "/assets/archive/webp/hyderabad-2026-cohosts-speaking-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-cohosts-speaking-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-cohosts-speaking-1440.webp",
    width: 682,
    height: 1024,
    originalFile: "/assets/archive/originals/media_1797443468587_65ba4b8b.jpg",
  },
  {
    id: "hyderabad-2026-team-stage-intro",
    order: 10,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Team and execution",
    alt: "Conference organisers speaking on stage beside projection screens at Microsoft IDC.",
    caption: "Stage introductions",
    featuredHome: false,
    isPortrait: true,
    src480: "/assets/archive/webp/hyderabad-2026-team-stage-intro-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-team-stage-intro-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-team-stage-intro-1440.webp",
    width: 682,
    height: 1024,
    originalFile: "/assets/archive/originals/media_1797443467476_4938fc0f.jpg",
  },
  {
    id: "hyderabad-2026-podium-hosts",
    order: 11,
    year: 2026,
    conference: "Hyderabad 2026",
    category: "Team and execution",
    alt: "Speaker at the podium with two conference hosts holding microphones at Microsoft IDC.",
    caption: "Podium & event hosting",
    featuredHome: true,
    isPortrait: false,
    src480: "/assets/archive/webp/hyderabad-2026-podium-hosts-480.webp",
    src960: "/assets/archive/webp/hyderabad-2026-podium-hosts-960.webp",
    src1440: "/assets/archive/webp/hyderabad-2026-podium-hosts-1440.webp",
    width: 1024,
    height: 682,
    originalFile: "/assets/archive/originals/media_1797443474018_5a6d0c38.jpg",
  },
];

export function getPhotoById(id: string): ArchivePhoto {
  return ARCHIVE_PHOTOS.find((p) => p.id === id) ?? ARCHIVE_PHOTOS[0];
}
