import type { SectionKey } from "./types";

export type FieldType = "text" | "textarea" | "lines" | "bool" | "image" | "file" | "links" | "select";

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  help?: string;
  options?: string[];
};

export type SectionDef = {
  key: SectionKey;
  label: string;
  list: boolean;
  fields: Field[];
  /** Field shown as each item's title in the list. */
  titleKey?: string;
};

export const sections: SectionDef[] = [
  {
    key: "profile",
    label: "Profile & hero",
    list: false,
    fields: [
      { key: "name", label: "Name", type: "text" },
      { key: "role", label: "Role line", type: "text" },
      { key: "interests", label: "Rotating interests", type: "lines", help: "One per line." },
      { key: "about", label: "About paragraphs", type: "lines", help: "One paragraph per line. Wrap words in **double stars** to make them bold." },
      { key: "status", label: "Status line", type: "text", help: "Shown with a green dot under the buttons. Leave empty to hide." },
      { key: "location", label: "Location", type: "text" },
      { key: "ctaLabel", label: "Main button text", type: "text" },
      { key: "photoUrl", label: "Profile photo", type: "image" },
      { key: "cvUrl", label: "CV / résumé PDF", type: "file" },
      { key: "email", label: "Public email", type: "text" },
      { key: "linkedin", label: "LinkedIn URL", type: "text" },
      { key: "github", label: "GitHub URL", type: "text" },
      { key: "youtube", label: "YouTube URL", type: "text" },
      { key: "kaggle", label: "Kaggle URL", type: "text" },
      { key: "scholar", label: "Google Scholar URL", type: "text" },
      { key: "contactTagline", label: "Contact section text", type: "textarea" },
      { key: "skillsTitle", label: "Skills section title", type: "text" },
      { key: "coursework", label: "Relevant coursework", type: "lines", help: "One per line." },
    ],
  },
  {
    key: "experience",
    label: "Experience",
    list: true,
    titleKey: "role",
    fields: [
      { key: "role", label: "Role", type: "text" },
      { key: "org", label: "Organisation", type: "text" },
      { key: "start", label: "Start", type: "text", help: "e.g. Mar 2025" },
      { key: "end", label: "End", type: "text", help: "e.g. Present, or leave empty" },
      { key: "location", label: "Location", type: "text" },
      { key: "summary", label: "One-line summary", type: "textarea" },
      { key: "bullets", label: "Details", type: "lines", help: "One bullet per line. Shown under “Details”." },
      { key: "hidden", label: "Hide from site", type: "bool" },
    ],
  },
  {
    key: "projects",
    label: "Projects",
    list: true,
    titleKey: "title",
    fields: [
      { key: "title", label: "Title", type: "text" },
      { key: "category", label: "Category tag", type: "text", help: "e.g. Research · Final year project" },
      { key: "year", label: "Year", type: "text" },
      { key: "role", label: "Your role", type: "text" },
      { key: "summary", label: "Short description (home page)", type: "textarea" },
      { key: "description", label: "Long description (projects page)", type: "textarea" },
      { key: "tags", label: "Tech tags", type: "lines", help: "One per line." },
      { key: "links", label: "Links", type: "links", help: "One per line: Label | https://…" },
      { key: "image", label: "Cover image", type: "image", help: "Optional. Without one, the animated figure is shown." },
      { key: "figure", label: "Animated figure", type: "select", options: ["eeg", "shrimp", "code", "web", "agent", "power", "rfid", "vision"] },
      { key: "featured", label: "Feature on home page", type: "bool" },
      { key: "hidden", label: "Hide from site", type: "bool" },
    ],
  },
  {
    key: "skills",
    label: "Skills",
    list: true,
    titleKey: "name",
    fields: [
      { key: "name", label: "Group name", type: "text" },
      { key: "items", label: "Skills", type: "lines", help: "One per line." },
    ],
  },
  {
    key: "education",
    label: "Education",
    list: true,
    titleKey: "qualification",
    fields: [
      { key: "years", label: "Years", type: "text" },
      { key: "institution", label: "Institution", type: "text" },
      { key: "qualification", label: "Qualification", type: "text" },
      { key: "highlights", label: "Highlights", type: "lines", help: "One per line." },
    ],
  },
  {
    key: "awards",
    label: "Awards",
    list: true,
    titleKey: "title",
    fields: [
      { key: "year", label: "Year", type: "text" },
      { key: "title", label: "Award / competition", type: "text" },
      { key: "result", label: "Result", type: "text" },
      { key: "forWhat", label: "For (project, organiser)", type: "text" },
    ],
  },
  {
    key: "volunteering",
    label: "Volunteering",
    list: true,
    titleKey: "org",
    fields: [
      { key: "org", label: "Organisation", type: "text" },
      { key: "role", label: "Role", type: "text" },
      { key: "years", label: "Years", type: "text" },
      { key: "summary", label: "Summary", type: "textarea" },
    ],
  },
];

/** A blank item for a list section. */
export function blankItem(def: SectionDef): Record<string, unknown> {
  const item: Record<string, unknown> = { id: Math.random().toString(36).slice(2, 10) };
  for (const f of def.fields) {
    item[f.key] =
      f.type === "lines" || f.type === "links" ? [] : f.type === "bool" ? false : f.type === "select" ? f.options?.[0] : "";
  }
  return item;
}
