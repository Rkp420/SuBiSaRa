import { User } from "@/types/user";

export type Global = {
  loading: boolean;
  errorMsg: string | null;
};

export type AppStore = {
  user: User;
  token: string;
  global: Global;
  isHydrated: boolean;
};
