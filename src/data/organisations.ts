export interface CommunityOrganisation {
  id: string;
  name: string;
  context: string;
  accentHex: string;
  logo: string;
}

export interface OfficialPartner {
  id: string;
  name: string;
  logo: string;
  designation: string;
  edition: string;
  description: string;
  accentHex: string;
}

export const COMMUNITY_ORGANISATIONS: CommunityOrganisation[] = [
  {
    id: "microsoft",
    logo: "/assets/affiliations/microsoft.png",
    name: "Microsoft",
    context: "Venue & alumni",
    accentHex: "#0078D4",
  },
  {
    id: "teradata",
    logo: "/assets/affiliations/teradata.svg",
    name: "Teradata",
    context: "AI engineering",
    accentHex: "#F37440",
  },
  {
    id: "vested-finance",
    logo: "/assets/affiliations/vested-finance.svg",
    name: "Vested Finance",
    context: "FinTech",
    accentHex: "#1D4ED8",
  },
];

interface AffiliationMark {
  id: string;
  name: string;
  logo: string;
  showName?: boolean;
}

// Current and former professional affiliations, including academic institutions.
export const PROFESSIONAL_AFFILIATIONS: AffiliationMark[] = [
  COMMUNITY_ORGANISATIONS[0],
  { id: "iit-hyderabad", name: "IIT Hyderabad", logo: "/assets/affiliations/iit-hyderabad-compact.png" },
  { id: "iit-bombay", name: "IIT Bombay", logo: "/assets/affiliations/iit-bombay-trimmed.png" },
  { id: "iit-madras", name: "IIT Madras", logo: "/assets/affiliations/iit-madras.png" },
  { id: "mit", name: "Massachusetts Institute of Technology (MIT)", logo: "/assets/affiliations/mit.svg" },
  { id: "google", name: "Google", logo: "/assets/affiliations/google.png" },
  { id: "amazon", name: "Amazon", logo: "/assets/affiliations/amazon.svg" },
  { id: "ibm", name: "IBM", logo: "/assets/affiliations/ibm.svg" },
  { id: "meta", name: "Meta", logo: "/assets/affiliations/meta.svg" },
  { id: "samsung", name: "Samsung", logo: "/assets/affiliations/samsung.svg" },
  { id: "nvidia", name: "NVIDIA", logo: "/assets/affiliations/nvidia-color.png" },
  { id: "apple", name: "Apple", logo: "/assets/affiliations/apple-standard.svg" },
  { id: "deepmind", name: "Google DeepMind", logo: "/assets/affiliations/deepmind.svg" },
  { id: "qualcomm", name: "Qualcomm", logo: "/assets/affiliations/qualcomm.png" },
  { id: "adobe", name: "Adobe", logo: "/assets/affiliations/adobe.svg" },
  { id: "jp-morgan", name: "J.P. Morgan", logo: "/assets/affiliations/jp-morgan.svg" },
  { id: "deloitte", name: "Deloitte", logo: "/assets/affiliations/deloitte.svg" },
  { id: "morgan-stanley", name: "Morgan Stanley", logo: "/assets/affiliations/morgan-stanley.svg" },
  { id: "uber", name: "Uber", logo: "/assets/affiliations/uber.svg" },
  { id: "jane-street", name: "Jane Street", logo: "/assets/affiliations/jane-street.svg" },
  COMMUNITY_ORGANISATIONS[1],
  { id: "oracle", name: "Oracle (OFSS)", logo: "/assets/affiliations/oracle.svg" },
  { id: "flipkart", name: "Flipkart", logo: "/assets/affiliations/flipkart.png" },
  { id: "iiit-hyderabad", name: "IIIT Hyderabad", logo: "/assets/affiliations/iiit-hyderabad-trimmed.png" },
  { id: "zomato", name: "Zomato", logo: "/assets/affiliations/zomato.svg" },
  { id: "zepto", name: "Zepto", logo: "/assets/affiliations/zepto.svg" },
  { id: "meesho", name: "Meesho", logo: "/assets/affiliations/meesho.png", showName: true },
  { id: "creditmitra", name: "CreditMitra", logo: "/assets/affiliations/creditmitra.png" },
  { id: "math", name: "TG MATH", logo: "/assets/affiliations/math-color.png" },
  { id: "t-hub", name: "T-Hub", logo: "/assets/affiliations/t-hub.svg" },
  { id: "cutx", name: "Credit Union of Texas", logo: "/assets/affiliations/cutx.svg" },
];

export const OFFICIAL_PARTNERS_2026: OfficialPartner[] = [
  {
    id: "microsoft-partner",
    name: "Microsoft",
    logo: "/assets/affiliations/microsoft.png",
    designation: "Venue Partner",
    edition: "Hyderabad 2026",
    description: "Hosted the 25 July 2026 conference at Microsoft IDC, Hyderabad.",
    accentHex: "#0078D4",
  },
  {
    id: "vested-partner",
    name: "Vested Finance",
    logo: "/assets/affiliations/vested-finance.svg",
    designation: "Title Sponsor",
    edition: "Hyderabad 2026",
    description: "Title Sponsor across Hyderabad 2026 passes and main stage.",
    accentHex: "#1E3A8A",
  },
];

export const BROTHERHOOD_COMMUNITY = {
  label: "Community Ally",
  name: "Creative Community",
  description:
    "Collaborating closely alongside Common Ground across creative technology, product design, and builder circles.",
  websiteLabel: "creativee.cc",
  websiteUrl: "https://creativee.cc",
  linkedinUrl: "https://www.linkedin.com/company/creativeecommunity/",
} as const;
