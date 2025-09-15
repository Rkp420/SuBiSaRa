/* eslint-disable @typescript-eslint/no-explicit-any */

import { constants } from "@/constants";

export default (() => {
  /** -------------------- General utils Start ------------------------- */
  const isEmpty = (value: any) => {
    if (value === constants.NA) return true;
    if (value === undefined || value === null) return true;

    const type = typeof value;
    if (["function", "number", "boolean", "symbol"].includes(type)) return false;
    if (Array.isArray(value) && !value.length) return true;
    if (type === "object") {
      const keys = [...Object.getOwnPropertyNames(value), ...Object.getOwnPropertySymbols(value)];
      if (keys.length) return false;
      return isNaN(Date.parse(value));
    }
    return !value;
  };

  const oring = (...conditions: any[]): boolean => {
    return conditions.some((condition) => !!condition);
  };

  const anding = (...conditions: any[]): boolean => {
    return conditions.every((condition) => !!condition);
  };

  const startCase = (text?: string) => {
    if (!text) return constants.EMPTY;
    text = lowerCase(text);
    let replacedString = parseString(text).replace(/[_-]/g, " ");
    let words = replacedString.trim().split(/\s+/);
    let startCase = words.map((word: string) => {
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
    return startCase.join(" ");
  };

  const upperCase = (text?: string) => {
    if (!text) return constants.EMPTY;
    return text.toUpperCase();
  };

  const lowerCase = (text?: string) => {
    if (!text) return constants.EMPTY;
    return text.toLowerCase();
  };

  /** -------------------- General utils End ------------------------- */

  /** -------------------- Parse values Start ------------------------- */
  const parseBoolean = (value?: string | null | number | boolean) => {
    if (value === constants.FALSE || value === constants.NA) {
      return false;
    }
    return !!value;
  };

  const parseNumber = (value?: string | null | number) => {
    if (!value) {
      return 0;
    }
    const number = Number(value || "0");
    if (isNaN(number)) {
      return 0;
    }
    return Number(number.toFixed(2));
  };

  const parseString = (text: string | null | undefined | number | Date | boolean) => {
    return !isEmpty(text) ? `${text}` : constants.EMPTY;
  };

  const parseArray = <T extends Array<any> = any[]>(array?: T): T[] => {
    if (!array) {
      return [];
    }
    return array.filter((item) => !isEmpty(item));
  };

  const parseObject = <T extends Record<any, any>>(object?: T): T => {
    const output = {} as T;
    if (!object || isEmpty(object)) {
      return output;
    }

    const keys = [...Object.getOwnPropertyNames(object), ...Object.getOwnPropertySymbols(object)];

    keys.forEach((key) => {
      const value = object[key as keyof T];
      if (!isEmpty(value)) {
        output[key as keyof T] = value;
      }
    });

    return output;
  };

  const parseDate = (date?: string) => {
    if (!date || isNaN(Date.parse(date))) {
      console.log("Date not found");
      return new Date();
    }
    return new Date(date);
  };

  const parseValueToDash = (value: any) => {
    return value ? value : constants.DOUBLE_DASH;
  };

  const parseDateToFriendly = (date?: string) => {
    let refDate = new Date();
    try {
      if (date) {
        refDate = new Date(date);
      }
    } catch (error) {
      console.log(error);
    }
    return (
      refDate.getDate() +
      " " +
      constants.SF_MONTHS[refDate.getMonth()] +
      ", " +
      refDate.getFullYear()
    );
  };

  const parseTimeToFriendly = (time?: string) => {
    if (!time) return "00:00";
    const [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "PM" : "AM";
    const friendlyHours = hours % 12 || 12; // Convert 0-23 hours to 12-hour format

    return `${friendlyHours}:${minutes.toString().padStart(2, "0")} ${period}`;
  };

  const parsePhoneToFriendly = (phone?: string) => {
    if (!phone) return constants.DOUBLE_DASH;
    // Remove all non-numeric characters
    const cleaned = phone.replace(/\D/g, "");

    // Format based on length
    if (cleaned.length === 10) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3"); // (123) 456-7890
    } else if (cleaned.length === 11 && cleaned.startsWith("1")) {
      return cleaned.replace(/1(\d{3})(\d{3})(\d{4})/, "+1 ($1) $2-$3"); // +1 (123) 456-7890
    } else if (cleaned.length === 12) {
      return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, "+$1 $2-$3"); // For international formats
    }

    return phone;
  };
  /** -------------------- Parse values End ------------------------- */

  /** -------------------- Objects Start ------------------------- */
  const getObjectValues = <T extends Object>(object: T): Array<any> => {
    if (isEmpty(object)) return [];
    return Object.values(object);
  };

  const getObjectKeys = <T extends Object>(obj: T): Array<keyof T> => {
    if (isEmpty(obj)) return [];
    return Object.keys(obj) as Array<keyof T>;
  };

  const getObjectEntries = <T extends Object>(obj: T): Array<[keyof T, any]> => {
    if (isEmpty(obj)) return [];
    return Object.entries(obj) as Array<[keyof T, any]>;
  };

  const findObjectValue = (object: Record<string, any>, path: string, defaultvalue?: any) => {
    if (isEmpty(object)) return defaultvalue;
    const properties = path.split("/");
    let tempValue = object;
    properties.every((path) => {
      if (isEmpty(path)) return true;
      tempValue = tempValue[path];
      return !!tempValue;
    });
    return tempValue || defaultvalue;
  };

  const mergedObject = <T extends Object = Record<string, any>>(
    preObject: T,
    newObject: Partial<T>,
  ): T => {
    for (const key in newObject) {
      const element = newObject[key];
      if (!isEmpty(element)) {
        preObject[key] = newObject[key] as any;
      }
    }
    return preObject;
  };
  /** -------------------- Objects End ------------------------- */

  /** -------------------- Array Start ------------------------- */
  const getArrayLastIndex = (array: any[]) => array.length - 1;
  /** -------------------- Array End ------------------------- */

  /** -------------------- Date start ------------------------- */
  const getDayMonthYear = (date: string): { day: string; month: string; year: string } => {
    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      throw new Error("Invalid date format");
    }

    const day = String(parsedDate.getDate()).padStart(2, "0");
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0"); // getMonth() is 0-indexed
    const year = String(parsedDate.getFullYear());

    return { day, month, year };
  };

  const getTodayDate = () => {
    return formatDate(new Date());
  };

  const getTimeStamp = (date: string) => new Date(date).getTime();

  const getLastYearDate = () => {
    const today = new Date(); // Get current date
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 12, today.getDate());

    // Adjust for edge case where last month is in previous year
    if (today.getMonth() === 0) {
      lastMonth.setFullYear(today.getFullYear() - 1);
    }

    return formatDate(lastMonth);
  };

  const getLastMonthDate = () => {
    const today = new Date(); // Get current date
    const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());

    // Adjust for edge case where last month is in previous year
    if (today.getMonth() === 0) {
      lastMonth.setFullYear(today.getFullYear() - 1);
    }

    return formatDate(lastMonth);
  };

  const getLastWeekDate = () => {
    const today = new Date(); // Get current date
    const lastWeek = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);

    return formatDate(lastWeek);
  };

  const getAllDatesBetween = (startDate: Date | string, endDate: Date | string) => {
    const dates = [];

    const start = new Date(startDate);
    const end = new Date(endDate);

    let currentDate = start;
    while (currentDate <= end) {
      dates.push(formatDate(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
  };

  const getYearMonthForLastYear = () => {
    let today = new Date();
    let yearMonthList = [];

    for (let i = 0; i < 12; i++) {
      let date = new Date(today.getFullYear(), today.getMonth() - i, 1);
      let yearMonth = date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
      yearMonthList.unshift(yearMonth);
    }

    return yearMonthList;
  };

  const formatDate = (date: Date | string, format: "DMY" | "YMD" = "YMD"): string => {
    const parsedDate = typeof date === "string" ? new Date(date) : date;

    if (isNaN(parsedDate.getTime())) {
      throw new Error("Invalid date");
    }

    const day = String(parsedDate.getDate()).padStart(2, "0");
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0"); // Month is zero-based
    const year = String(parsedDate.getFullYear());

    return format === "DMY" ? `${day}-${month}-${year}` : `${year}-${month}-${day}`;
  };

  /** -------------------- Date end ------------------------- */

  /** -------------------- Time utils start ------------------------- */
  function getLocalTime(isoDateString: string, isIncludedSec: boolean) {
    const date = new Date(isoDateString);
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = isIncludedSec ? date.getSeconds().toString().padStart(2, "0") : "";
    const formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}${seconds && ":" + seconds}`;

    return formattedTime;
  }
  /** -------------------- Time utils end ------------------------- */

  /** -------------------- Json Start ------------------------- */
  const jsonStringify = <T extends any>(object?: T): any | undefined => {
    try {
      if (!object) {
        return undefined;
      }
      return JSON.stringify(object);
    } catch (error: any) {
      // eslint-disable-next-line no-console
      console.log("Error in jsonStringify:", error.message);
      return undefined;
    }
  };

  const jsonParse = <T extends Object = any>(text?: string): T | undefined => {
    try {
      if (!text) {
        return undefined;
      }
      return JSON.parse(text);
    } catch (error: any) {
      // eslint-disable-next-line no-console
      console.log("Error in jsonParse:", error.message);
      return undefined;
    }
  };
  /** -------------------- Json End ------------------------- */
  return {
    isEmpty,
    anding,
    oring,
    startCase,
    upperCase,
    lowerCase,
    json: {
      stringify: jsonStringify,
      parse: jsonParse,
    },
    parse: {
      boolean: parseBoolean,
      number: parseNumber,
      string: parseString,
      array: parseArray,
      object: parseObject,
      date: parseDate,
      valueToDash: parseValueToDash,
      dateToFriendly: parseDateToFriendly,
      timeToFriendly: parseTimeToFriendly,
      phoneToFriendly: parsePhoneToFriendly,
    },
    object: {
      getEntries: getObjectEntries,
      getValues: getObjectValues,
      getKeys: getObjectKeys,
      merge: mergedObject,
      findValue: findObjectValue,
    },
    array: {
      getLastIndex: getArrayLastIndex,
    },
    date: {
      getDayMonthYear,
      getTodayDate,
      getTimeStamp,
      getLastYearDate,
      getLastMonthDate,
      getLastWeekDate,
      getAllDatesBetween,
      getYearMonthForLastYear,
      formate: formatDate,
    },
    time: {
      getLocalTime,
    },
  };
})();
