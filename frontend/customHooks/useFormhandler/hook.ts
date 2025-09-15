import { useState } from "react";
import { FormErrors, FormValues, ValidateOptions } from "./types";
import { EMPTY, ERROR_MESSAGE, resetFormErrors, resetFormValues } from "./utils";

export const useFormHandler = <Key extends string = string>({
  initialValues,
  validateOptions,
}: {
  initialValues: FormValues<Key>;
  validateOptions: ValidateOptions<Key>;
}) => {
  const {
    requiredKeys,
    onSubmiValidations,
    realTimeValidations,
    customValidations,
  } = validateOptions;

  const [formValues, setFormValues] = useState<FormValues<Key>>(initialValues);
  const [formErrors, setFormErrors] = useState<FormErrors<Key>>(
    resetFormErrors(initialValues)
  );

  /** 🖊️ Handle input change */
  const handleOnChange = (event: React.ChangeEvent<any>) => {
    if (!event?.target) return;
    const { name, value, type, checked } = event.target;
    if (!name) return;

    let newValue: string | boolean | number = value;

    if (type === "checkbox") {
      newValue = checked;
    }

    setFormValues((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Run real-time validations
    const realTimeRule = realTimeValidations.find((v) => v.key === name);
    if (realTimeRule && !realTimeRule.regex.test(String(newValue))) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: realTimeRule.errorMessage || ERROR_MESSAGE.INVALID,
      }));
    } else {
      setFormErrors((prev) => ({
        ...prev,
        [name]: EMPTY,
      }));
    }
  };

  /** Validate whole form (on submit) */
  const validateForm = (): boolean => {
    const errors: FormErrors<Key> = resetFormErrors(initialValues);

    // Required fields
    requiredKeys.forEach((key) => {
      if (
        formValues[key] === undefined ||
        formValues[key] === null ||
        formValues[key] === "" ||
        (typeof formValues[key] === "boolean" && formValues[key] === false)
      ) {
        errors[key] = ERROR_MESSAGE.REQUIRED;
      }
    });

    // Regex checks (on submit validations)
    onSubmiValidations.forEach((rule) => {
      const value = formValues[rule.key];
      if (value && !rule.regex.test(String(value))) {
        errors[rule.key] = rule.errorMessage || ERROR_MESSAGE.INVALID;
      }
    });

    // Custom validations
    const customErrors = customValidations(formValues);
    Object.keys(customErrors).forEach((key) => {
      const typedKey = key as Key;
      if (customErrors[typedKey]) {
        errors[typedKey] = customErrors[typedKey];
      }
    });

    setFormErrors(errors);

    return Object.values(errors).every((x) => !x);
  };

  /** 📤 Submit handler */
  const handleOnSubmit = (
    onSubmit: (
      formValues: FormValues<Key>,
      isValid: boolean
    ) => void | Promise<void>,
    event?: React.FormEvent
  ) => {
    if (event) event.preventDefault();
    const isValid = validateForm();
    onSubmit(formValues, isValid);
  };

  /** ♻️ Reset */
  const resetForm = (resetKeys?: Key[]) => {
    if (!resetKeys || resetKeys.length === 0) {
      setFormValues(resetFormValues(initialValues));
      setFormErrors(resetFormErrors(initialValues));
    } else {
      setFormValues((prev) => {
        const updated = { ...prev };
        resetKeys.forEach((key) => {
          updated[key] = EMPTY;
        });
        return updated;
      });

      setFormErrors((prev) => {
        const updated = { ...prev };
        resetKeys.forEach((key) => {
          updated[key] = EMPTY;
        });
        return updated;
      });
    }
  };

  /** 🔧 Setters */
  const setFormError = (key: Key, errorMessage: string) => {
    setFormErrors((prev) => ({
      ...prev,
      [key]: errorMessage,
    }));
  };

  const setFormValue = (key: Key, value: string | boolean | number) => {
    setFormValues((prev) => ({
      ...prev,
      [key]: value,
    }));
    setFormErrors((prev) => ({
      ...prev,
      [key]: EMPTY,
    }));
  };

  const setFormData = (formData: Partial<FormValues<Key>>) => {
    setFormValues((prev) => ({
      ...prev,
      ...formData,
    }));
  };

  return {
    formValues,
    formErrors,
    handleOnChange,
    handleOnSubmit,
    validateForm,
    resetForm,
    setFormError,
    setFormValue,
    setFormData,
  };
};