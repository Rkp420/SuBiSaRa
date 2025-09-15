import regex from "./regex";
import general from "./general";
import _private from "./private";

export const constants = {
  ...regex,
  ...general,
  ..._private,
};
