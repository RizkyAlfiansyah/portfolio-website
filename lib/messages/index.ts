import { en } from "./en";
import { id } from "./id";
import { ui } from "../locale";

export const messages = {
  en: { ...en, ...ui.en },
  id: { ...id, ...ui.id }
};
