export const project = {
  repository: "https://github.com/enestsc/BioAuth",
  report: "/reports/bioauth-final-report.pdf",
  designV1: "/reports/bioauth-low-level-design-v1.pdf",
  designV2: "/reports/bioauth-low-level-design-v2.pdf",
  term: "Fall 2026–2027",
  updated: "26 December 2026",
};

export const team = [
  { name: "Esra Eda Kılıç", initials: "EK" },
  { name: "Enes Taşçı", initials: "ET" },
  { name: "Ömer Taylan Alemdar", initials: "ÖA" },
  { name: "Batuhan Mert Korkmaz", initials: "BK" },
];

export const milestones = [
  { date: "16 Oct 2026", iso: "2026-10-16", label: "Low-Level Design · v1", detail: "Initial design and first backlog snapshot", available: true, status: "Report available", href: "/reports/bioauth-low-level-design-v1.pdf" },
  { date: "23 Oct 2026", iso: "2026-10-23", label: "Low-Level Design · v2", detail: "Design revision after supervisor feedback", available: true, status: "Report available", href: "/reports/bioauth-low-level-design-v2.pdf" },
  { date: "20 Nov 2026", iso: "2026-11-20", label: "Test Plan", detail: "Testing protocol and updated backlog", available: true, status: "Completed", href: null },
  { date: "31 Dec 2026", iso: "2026-12-31", label: "Final Report", detail: "Implementation, verification and limitations", available: true, status: "Report available", href: "/reports/bioauth-final-report.pdf" },
  { date: "04–17 Jan 2027", iso: "2027-01-04", label: "Presentation & Demo", detail: "Poster, presentation and demonstration · exact date TBA", available: false, status: "Next milestone", href: null },
];

export const documents = [
  { title: "Final Report", version: "Final delivery", date: "December 2026", description: "The implemented system, its verification, limitations and future work.", href: project.report, status: "Available", course: "CMPE 492", type: "PDF · 24 pages" },
  { title: "Low-Level Design Report", version: "Version 1.0", date: "16 October 2026", description: "Architecture, evidence contracts, fusion policies and the implementation plan.", href: project.designV1, status: "Available", course: "CMPE 492", type: "PDF" },
  { title: "Low-Level Design Report", version: "Version 2", date: "23 October 2026", description: "Design revision following supervisor feedback.", href: project.designV2, status: "Available", course: "CMPE 492", type: "PDF" },
  { title: "Test Plan Report", version: "Testing", date: "November 2026", description: "Test cases, evaluation protocol, responsibilities and testing environment.", href: null, status: "Prepared", course: "CMPE 492", type: "PDF" },
  { title: "Project Proposal", version: "Project definition", date: "Spring 2026", description: "The initial problem, motivation and proposed project scope.", href: "/reports/bioauth-project-proposal.pdf", status: "Available", course: "CMPE 491", type: "PDF · 3 pages" },
  { title: "Project Specifications Report", version: "Requirements", date: "27 March 2026", description: "Functional requirements, constraints and the intended system behaviour.", href: "/reports/bioauth-project-specifications.pdf", status: "Available", course: "CMPE 491", type: "PDF · 12 pages" },
  { title: "Project Analysis Report", version: "Analysis", date: "6 April 2026", description: "Problem analysis, system requirements and application models.", href: "/reports/bioauth-project-analysis.pdf", status: "Available", course: "CMPE 491", type: "PDF · 20 pages" },
  { title: "High-Level Design Report", version: "System design", date: "13 May 2026", description: "The architectural foundation refined by the CMPE 492 low-level design.", href: "/reports/bioauth-high-level-design.pdf", status: "Available", course: "CMPE 491", type: "PDF · 15 pages" },
];
