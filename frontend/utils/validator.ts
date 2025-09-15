import generalUtils from "./general";

import { constants } from "@/constants";

const { EMPTY, ERROR_MESSAGE, REGEX_NUMBER, REGEX_PHONE, REGEX_EMAIL } =
  constants;

export default (() => {
  const validateNumber = (value: string) => {
    return !!value && !!value.match(REGEX_NUMBER);
  };

  const validatePhone = (value: string) => {
    return !!value && !!value.match(REGEX_PHONE);
  };

  const validateEmail = (value: string) => {
    return !!value && !!value.match(REGEX_EMAIL);
  };

  const checkRequired = (data?: string) => {
    return !generalUtils.isEmpty(data) ? EMPTY : ERROR_MESSAGE.REQUIRED;
  };

  const getComparedValue = <T>(preValue: T, currValue: T) => {
    if (preValue !== currValue) {
      return currValue;
    }
    return undefined;
  };

  return {
    validateNumber,
    validatePhone,
    validateEmail,
    checkRequired,
    getComparedValue,
  };
})();
