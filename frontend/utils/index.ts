import general from "./general";
import init from "./init";
import _private from "./private";
import validator from "./validator";

export const utils = {
  ..._private,
  ...init,
  ...general,
  ...validator,
};
