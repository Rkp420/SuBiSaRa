export default (() => ({
  REGEX_NUMBER: /^[0-9]+$/,
  REGEX_PHONE: /^(\+\d{1,3}[- ]?)?\d{10}$/,
  REGEX_EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  REGEX_NAME: /^[a-zA-Z\s.'-]{2,50}$/,
  REGEX_DATE: /^(19|20)\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  REGEX_STREET: /^[a-zA-Z0-9\s,'-.]{3,100}$/,
  REGEX_STATE: /^[a-zA-Z\s&'-]{2,50}$/,
  REGEX_CITY: /^[a-zA-Z\s&'-]{2,50}$/,
  REGEX_ZIPCODE: /^\d{5,10}$/,
  REGEX_COUNTRY: /^[a-zA-Z\s&'-]{2,50}$/,
}))();
