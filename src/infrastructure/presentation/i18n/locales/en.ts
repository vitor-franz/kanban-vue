/**
 * English interface text, the source language: its shape is the schema every other language must
 * match.
 */
export const en = {
  app: {
    name: "Kanban",
  },
  sidebar: {
    homeLink: "Kanban — my boards",
    navLabel: "Main menu",
    boards: "My boards",
    settings: "Settings",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  boards: {
    title: "My boards",
    summary: "{boards}, {cards}, {overdue}.",
    boardCount: "{value} boards | {value} board | {value} boards",
    cardCount: "{value} cards | {value} card | {value} cards",
    overdueCount: "{value} overdue | {value} overdue | {value} overdue",
    completed: "{value} completed",
    progress: "Progress of {name}",
    newBoard: "New board",
  },
  newBoard: {
    title: "New board",
    name: "Name",
    namePlaceholder: "e.g. Personal project",
    template: "Column template",
    color: "Color",
    cancel: "Cancel",
    create: "Create board",
    templates: {
      basic: "Basic: To do, In progress, Done",
      sprint: "Sprint: Backlog, To do, In progress, Review, Done",
      study: "Study: To study, Studying, Reviewing, Learned",
    },
    colors: {
      blue: "Blue",
      teal: "Teal",
      purple: "Purple",
      red: "Red",
      orange: "Orange",
      cyan: "Cyan",
    },
  },
  settings: {
    title: "Settings",
  },
};

/**
 * Shape of the interface text: the keys every language file must provide.
 */
export type MessageSchema = typeof en;
