import type { MessageSchema } from "@/infrastructure/presentation/i18n/locales/en";

declare module "vue-i18n" {
  export interface DefineLocaleMessage extends MessageSchema {}
}
