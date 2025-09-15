export type FormValues<Key extends string = string> = Record<
  Key,
  string | boolean | number
>;

export type FormErrors<Key extends string = string> = Record<
  Key,
  string
>;

export type FormatValidations<Key extends string = string> = {
    key: Key;
    regex: RegExp;
    errorMessage?: string;
}

export type ValidateOptions<Key extends string = string> = {
  requiredKeys?: Key[];
  realTimeValidations?: FormatValidations<Key>[];
  onSubmiValidations?: FormatValidations<Key>[];
  customValidations?: (values: FormValues<Key>) => FormErrors<Key>;
};
