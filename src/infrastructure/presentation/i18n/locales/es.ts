import type { MessageSchema } from "./en";

/**
 * Spanish interface text.
 */
export const es: MessageSchema = {
  app: {
    name: "Kanban",
  },
  sidebar: {
    homeLink: "Kanban — mis tableros",
    navLabel: "Menú principal",
    boards: "Mis tableros",
    settings: "Configuración",
    menu: "Menú",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  boards: {
    title: "Mis tableros",
    summary: "{boards}, {cards}, {overdue}.",
    boardCount: "{value} tableros | {value} tablero | {value} tableros",
    cardCount: "{value} tarjetas | {value} tarjeta | {value} tarjetas",
    overdueCount: "{value} vencidas | {value} vencida | {value} vencidas",
    completed: "{value} completado",
    progress: "Progreso de {name}",
    newBoard: "Nuevo tablero",
  },
  newBoard: {
    title: "Nuevo tablero",
    name: "Nombre",
    namePlaceholder: "p. ej.: Proyecto personal",
    template: "Plantilla de columnas",
    color: "Color",
    cancel: "Cancelar",
    create: "Crear tablero",
    templates: {
      basic: "Básica: Por hacer, En curso, Hecho",
      sprint: "Sprint: Backlog, Por hacer, En curso, Revisión, Hecho",
      study: "Estudio: Por estudiar, Estudiando, Repasando, Aprendido",
    },
    colors: {
      blue: "Azul",
      teal: "Verde azulado",
      purple: "Morado",
      red: "Rojo",
      orange: "Naranja",
      cyan: "Cian",
    },
  },
  settings: {
    title: "Configuración",
  },
};
