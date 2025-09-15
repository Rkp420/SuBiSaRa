import { User } from "@/types";
import { Global, AppStore } from "./types";

const initCurrentUser: User = {
  id: "",
  name: "",
  email: "",
  password: "",
};

const initGlobal: Global = {
  loading: false,
  errorMsg: null,
};

export const initialAppStore: AppStore = {
  user: initCurrentUser,
  token: "",
  global: initGlobal,
  isHydrated: false,
};
