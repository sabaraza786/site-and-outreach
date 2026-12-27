export type Project = {
  title: string;
  what: string;
  why: string;
  result: string;
  link: string | null;
  noLinkReason: string | null;
};

// YOUR TURN start projects-data
// Chapter 3.4. Move your project write-ups here from content/site.md, field by field.
export const projects: Project[] = [
  {
    title: "iTask – Todo Web App",
    what: "I built a task manager using React and Vite where users can add, edit, delete, and mark tasks as completed.",
    why: "People often forget their daily to-dos when they rely only on memory or scattered paper notes.",
    result: "Tasks are saved in browser localStorage, so they remain available after refreshing the page.",
    link: "https://github.com/sabaraza786/ToDo_App",
    noLinkReason: null,
  },
   {
    title: "AI CRM Dashboard",
    what: "I built an AI-powered CRM dashboard concept for managing clients, tracking leads, and viewing business analytics.",
    why: "Businesses need a clear way to organize client information and prioritize potential customers.",
    result: "The dashboard brings client management, lead scoring, and analytics into one interface.",
    link: "https://github.com/sabaraza786/AI_CRM_Dashboard",
    noLinkReason: null,
  },
];
// YOUR TURN end projects-data
