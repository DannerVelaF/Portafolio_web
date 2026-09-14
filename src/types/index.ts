export interface Project {
  id: string;
  title: string;
  category: string;
  kind: "professional" | "personal";
  description: string;
  longDescription: string;
  tech: string[];
  links: { github?: string; live?: string };
  gridSpan: string;
  accent: "emerald" | "violet" | "amber" | "sky" | "rose";
  visual: "mobile" | "workflow" | "costs" | "social" | "analytics" | "health";
  outcome?: string;
}

export interface FormFields {
  name: string;
  email: string;
  message: string;
}

export type FormStatus = "idle" | "loading" | "success" | "error";
