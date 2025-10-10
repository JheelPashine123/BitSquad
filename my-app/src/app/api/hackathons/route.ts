import { NextResponse } from "next/server";

export type Platform = "Devpost" | "Unstop" | "Devfolio" | string;

export interface Hackathon {
  id: string;
  name: string;
  platform: Platform;
  startDate?: string;
  endDate?: string;
  logoUrl?: string;
  description?: string;
  registrationUrl: string;
  college?: string;
  audience?: "All" | "Women" | string;
  prize?: string;
}

const sample: Hackathon[] = [
  {
    id: "reskilll-1",
    name: "HereIndia Hack",
    platform: "Reskilll",
    startDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 20).toISOString(),
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 21).toISOString(),
    logoUrl: "/images/reskilll.svg",
    description: "A hack hosted on Reskilll platform for innovative solutions.",
    registrationUrl: "https://reskilll.com/hack/hereindia",
    college: "Online",
    audience: "All",
  },
  {
    id: "analyticsvidhya-1",
    name: "Women in the Loop",
    platform: "AnalyticsVidhya",
    startDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(),
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 11).toISOString(),
    logoUrl: "/images/analyticsvidhya.svg",
    description: "Data science hackathon focused on women participants.",
    registrationUrl: "https://www.analyticsvidhya.com/datahack/contest/women-in-the-loop-a-data-science-hackathon-by-bain",
    college: "Online",
    audience: "Women",
  },
  {
    id: "acm-1",
    name: "ACM India Hackathon",
    platform: "ACM",
    startDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString(),
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 32).toISOString(),
    logoUrl: "/images/acm.svg",
    description: "ACM national hackathon event.",
    registrationUrl: "https://event.india.acm.org/hackathon",
    college: "Multiple",
    audience: "All",
  },
  {
    id: "hackcbs-1",
    name: "HackCBS",
    platform: "HackCBS",
    startDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 12).toISOString(),
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 13).toISOString(),
    logoUrl: "/images/hackcbs.svg",
    description: "HackCBS student hackathon.",
    registrationUrl: "https://hackcbs.tech/",
    college: "CBS University",
    audience: "All",
  },
  {
    id: "devfolio-1",
    name: "Inter College Hackfest",
    platform: "Devfolio",
    startDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 15).toISOString(),
  logoUrl: "/images/devfolio.svg",
    description: "Inter-college hackfest with prizes and mentorship.",
    registrationUrl: "https://devfolio.co/inter-college-hackfest/register",
    college: "ABC Engineering College",
    audience: "Women",
    prize: "$2,000",
  },
];

export async function GET(req: Request) {
  const url = new URL(req.url);
  const college = url.searchParams.get("college");
  const audience = url.searchParams.get("audience");
  const pageParam = url.searchParams.get("page");
  const pageSizeParam = url.searchParams.get("pageSize");

  let results = sample.slice();

  const collegeFilter = college && college.toLowerCase() !== "all" ? college.toLowerCase() : null;
  const audienceFilter = audience && audience.toLowerCase() !== "all" ? audience.toLowerCase() : null;

  if (collegeFilter) {
    results = results.filter((s) => (s.college || "").toLowerCase() === collegeFilter);
  }
  if (audienceFilter) {
    results = results.filter((s) => ((s.audience || "All").toLowerCase() === audienceFilter));
  }

  // facets should be derived from the full dataset so UI selects don't disappear when filtering
  const colleges = Array.from(new Set(sample.map((r) => r.college).filter(Boolean)));
  const audiences = Array.from(new Set(sample.map((r) => (r.audience || "All")).filter(Boolean)));

  const page = Math.max(1, parseInt(pageParam || "1", 10));
  const pageSize = Math.max(1, parseInt(pageSizeParam || "9", 10));

  const total = results.length;
  const start = (page - 1) * pageSize;
  const items = results.slice(start, start + pageSize);

  return NextResponse.json({ items, total, facets: { colleges, audiences } });
}
