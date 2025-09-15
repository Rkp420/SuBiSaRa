export const EMPTY = "";
export const INPUT_TYPES = {
  CHECKBOX: "checkbox",
};
export const ERROR_MESSAGE = {
  INVALID: "Invalid",
  REQUIRED: "Required",
  PERCENTAGE: "Should be between 1 to 100%",
};

/**
 * Reset all properties of FormValues to an "empty" default.
 * - string → ""
 * - number → 0
 * - boolean → false
 */
export const resetFormValues = <Key extends string>(
  object: Record<Key, string | number | boolean>
): Record<Key, string | number | boolean> => {
  const tempObject: Record<Key, string | number | boolean> = { ...object };
  Object.keys(object).forEach((key) => {
    const value = tempObject[key as Key];
    if (typeof value === "number") {
      tempObject[key as Key] = 0;
    } else if (typeof value === "boolean") {
      tempObject[key as Key] = false;
    } else {
      tempObject[key as Key] = EMPTY;
    }
  });
  return tempObject;
};

/**
 * Reset all properties of FormErrors to ""
 */
export const resetFormErrors = <Key extends string>(
  object: Record<Key, string | number | boolean>
): Record<Key, string> => {
  const tempObject: Record<Key, string> = {} as Record<Key, string>;
  Object.keys(object).forEach((key) => {
    tempObject[key as Key] = EMPTY;
  });
  return tempObject;
};
