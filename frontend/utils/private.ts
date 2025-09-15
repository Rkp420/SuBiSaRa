import { ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { constants } from "@/constants";
import { store } from "@/context";

export default (() => {
  const cn = (...inputs: ClassValue[]) => {
    return twMerge(clsx(inputs));
  };

  const isLoggedIn = () => {
    const storeValue = store.getStore();
    if (!storeValue.token) {
      return false;
    }
    return true;
  };

  const shouldLoggedIn = () => {
    if (isLoggedIn()) {
      return true;
    }
    // setAuthenticationModalInfoToStore({ open: true });
    return false;
  };

  const isTokenValid = (token?: string): boolean => {
    if (!token) return false;
    try {
      const [, payload] = token.split(".");
      const decoded = JSON.parse(atob(payload));
      if (!decoded.exp) return true;
      const now = Math.floor(Date.now() / 1000);
      return decoded.exp > now;
    } catch {
      return false;
    }
  };

  const setDataToLocalStorage = (key: string, data: string) => {
    if (typeof window !== constants.UNDEFINED) {
      window.localStorage.setItem(key, data);
    }
  };

  const getDataFromLocalStorage = (key: string) => {
    if (typeof window !== constants.UNDEFINED) {
      return window.localStorage.getItem(key);
    }
  };

  const getRandomColor = () => {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    var color = `rgb(${r},${g},${b})`;
    return color;
  };

  const copyContentFromDom = async (id: string) => {
    try {
      let text = document.getElementById(id)?.innerHTML;
      if (!text) return;
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  return {
    cn,
    isLoggedIn,
    isTokenValid,
    getRandomColor,
    shouldLoggedIn,
    copyContentFromDom,
    localStorage: {
      setData: setDataToLocalStorage,
      getData: getDataFromLocalStorage,
    },
  };
})();
