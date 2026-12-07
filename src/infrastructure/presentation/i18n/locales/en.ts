/**
 * English interface text, the source language: its shape is the schema every other language must
 * match.
 */
export const en = {
  app: {
    name: "Kanban",
  },
  header: {
    homeLink: "Kanban — my boards",
    navLabel: "Main menu",
    boards: "My boards",
    settings: "Settings",
  },
  boards: {
    title: "My boards",
  },
  settings: {
    title: "Settings",
  },
};

/**
 * Shape of the interface text: the keys every language file must provide.
 */
export type MessageSchema = typeof en;
