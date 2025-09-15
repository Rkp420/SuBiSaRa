import { createContext, useEffect, useState } from "react";
import { initialAppStore } from "./constants";
import { AppStore } from "./types";
import { utils } from "@/utils";

export type AppStoreContextType = {
  store: AppStore;
  update: (
    value: Partial<AppStore> | ((prev: AppStore) => Partial<AppStore>)
  ) => void;
  reset: (keys: (keyof AppStore)[]) => void;
};

class AppStoreManager {
  private static globalSetStore: React.Dispatch<
    React.SetStateAction<AppStore>
  > | null = null;
  private static globalStore: AppStore = {
    ...initialAppStore,
  };

  static init(
    setStore: React.Dispatch<React.SetStateAction<AppStore>>,
    store: AppStore
  ) {
    if (!this.globalSetStore) {
      this.globalSetStore = setStore;
      this.globalStore = { ...store, isHydrated: true };
    }
  }

  static reset<K extends keyof AppStore>(keys?: K[]) {
    if (!this.globalSetStore) {
      console.warn("App store not ready yet");
      return;
    }
    this.globalSetStore((prev) => {
      let newStore: AppStore;

      if (keys?.length) {
        newStore = { ...prev };
        keys.forEach((k) => {
          newStore[k] = initialAppStore[k];
        });
      } else {
        newStore = { ...initialAppStore, isHydrated: true };
      }

      this.globalStore = newStore;

      try {
        localStorage.setItem("store", JSON.stringify(newStore));
      } catch (err) {
        console.error("Failed to persist reset store:", err);
      }

      return newStore;
    });
  }

  static getStore() {
    return this.globalStore;
  }

  static update(
    value: Partial<AppStore> | ((prev: AppStore) => Partial<AppStore>)
  ) {
    if (!this.globalSetStore) {
      console.warn("App store not ready yet");
      return;
    }

    const prevStore = this.globalStore;
    const updates = typeof value === "function" ? value(prevStore) : value;
    const newState = { ...prevStore, ...updates };

    // Storing SnapShot of the Store (For Synchronous Update)
    this.globalStore = newState;

    // Persist entire store into localStorage
    try {
      localStorage.setItem("store", JSON.stringify(newState));
    } catch (err) {
      console.error("Failed to persist store:", err);
    }
    
    // Finally To Update the Store Asynchronously
    this.globalSetStore(() => newState);
  }
}

const AppStoreContext = createContext<AppStoreContextType>({
  store: initialAppStore,
  update: () => {},
  reset: () => {},
});

const AppStoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<AppStore>({
    ...initialAppStore,
  });

  useEffect(() => {
    let initalState = {
      ...initialAppStore,
      isHydrated: true,
    };

    const storedData = localStorage.getItem("store");
    if (storedData) {
      try {
        const parsedData: AppStore = JSON.parse(storedData);
        
        if (utils.isTokenValid(parsedData.token)) {
          initalState = {...parsedData, isHydrated: true};
        } else {
          console.warn("Expired token found, resetting store");
        }
      } catch (err) {
        console.log("Error Parsing Stored Data", err);
      }
    }

    setState(initalState);
    AppStoreManager.init(setState, initalState);
  }, []);
  return (
    <AppStoreContext.Provider
      value={{
        store: state,
        update: AppStoreManager.update,
        reset: AppStoreManager.reset,
      }}
    >
      {children}
    </AppStoreContext.Provider>
  );
};

const store = AppStoreManager;
export { store, AppStoreProvider, AppStoreContext };
