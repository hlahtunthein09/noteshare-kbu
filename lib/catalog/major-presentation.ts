/** Visual identities from Figma Home, keyed to real curriculum codes. */
const presentations = {
  "DEMO-DTI": { order: 1, badge: "B.Sc.", icon: "faculty-technology" },
  "DEMO-THAI": { order: 2, badge: "B.A.", icon: "faculty-thai" },
  "DEMO-HRM": { order: 3, badge: "BA", icon: "faculty-hospitality" },
  "DEMO-CE": { order: 4, badge: "B.Eng.", icon: "faculty-engineering" },
  "DEMO-LC": { order: 5, badge: "BA · Int'l", icon: "faculty-language" },
  "DEMO-AIM": { order: 6, badge: "BBA · Int'l", icon: "faculty-aviation" },
  "DEMO-ME": { order: 7, badge: "BBA", icon: "faculty-management" },
} as const;

export function majorPresentation(code: string) {
  return presentations[code as keyof typeof presentations] ?? { order: 99, badge: "Demo", icon: "major-card" as const };
}
