import type { MessageSchema } from "./en";

/**
 * Portuguese (Brazil) interface text.
 */
export const ptBR: MessageSchema = {
  app: {
    name: "Kanban",
  },
  sidebar: {
    homeLink: "Kanban — meus quadros",
    navLabel: "Menu principal",
    boards: "Meus quadros",
    settings: "Configurações",
    menu: "Menu",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  boards: {
    title: "Meus quadros",
    summary: "{boards}, {cards}, {overdue}.",
    boardCount: "{value} quadros | {value} quadro | {value} quadros",
    cardCount: "{value} cards | {value} card | {value} cards",
    overdueCount: "{value} atrasados | {value} atrasado | {value} atrasados",
    completed: "{value} concluído",
    progress: "Progresso de {name}",
    newBoard: "Novo quadro",
  },
  newBoard: {
    title: "Novo quadro",
    name: "Nome",
    namePlaceholder: "ex.: Projeto pessoal",
    template: "Modelo de colunas",
    color: "Cor",
    cancel: "Cancelar",
    create: "Criar quadro",
    templates: {
      basic: "Básico: A fazer, Em andamento, Concluído",
      sprint: "Sprint: Backlog, A fazer, Em andamento, Revisão, Concluído",
      study: "Estudo: Para estudar, Estudando, Revisando, Aprendido",
    },
    colors: {
      blue: "Azul",
      teal: "Verde-azulado",
      purple: "Roxo",
      red: "Vermelho",
      orange: "Laranja",
      cyan: "Ciano",
    },
  },
  settings: {
    title: "Configurações",
  },
};
