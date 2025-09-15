"use client";

import { useRouter } from "next/navigation";

import { loginApi, LoginApiReq } from "@/apies";
import { constants } from "@/constants";
import { FormValues, useAppStore, useFormHandler } from "@/customHooks";
import { utils } from "@/utils";
import toast from "react-hot-toast";

type LoginFormKeys = "email" | "password";

const initFormValues: FormValues<LoginFormKeys> = {
  email: "",
  password: "",
};

export const useLogin = () => {
  const router = useRouter();
  const { update } = useAppStore();

  const {
    formValues,
    formErrors,
    handleOnSubmit,
    handleOnChange,
    setFormError,
  } = useFormHandler<LoginFormKeys>({
    initialValues: initFormValues,
    validateOptions: {
      requiredKeys: ["email", "password"],
      onSubmiValidations: [
        {
          key: "email",
          regex: constants.REGEX_EMAIL,
          errorMessage: "Please enter a valid email",
        },
        {
          key: "password",
          regex: /^.{8,}$/,
          errorMessage: "Password must be at least 8 characters",
        },
      ],
    },
  });

  const formSubmit = async (
    data: FormValues<LoginFormKeys>,
    isValid: boolean
  ) => {
    if (!isValid) return;

    try {
      const payload: LoginApiReq = {
        emailOrPhone: String(data.email),
        password: String(data.password),
      };

      const response = await loginApi(payload);
      if (!response || utils.isEmpty(response)) {
        setFormError("password", "Invalid email or password");
        return;
      }
      update({ token: response.data.token });
      await utils.initAppConfig();
      router.push("/dashboard");
    } catch (err) {
      console.error("❌ Login failed:", err);
      toast.error("Something went wrong, try again");
    }
  };

  return {
    formValues,
    formErrors,
    handleOnSubmit,
    handleOnChange,
    formSubmit,
  };
};
