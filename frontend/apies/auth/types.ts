import { User } from "@/types";

export interface UserRegisterApiReq {
  name: string;
  email: string;
  phone: string;
  password: string;
}
export interface LoginApiReq {
  emailOrPhone: string;
  password: string;
}

export interface LoginApiRes {
  token: string;
  expiredIn: string;
}

export interface GetTokenApiRes {
  expiredIn: string;
  token: string;
}

export interface ChangePasswordApiReq {
  oldPassword: string;
  newPassword: string;
}

export interface SendOtpApiReq {
  email: string;
}
export interface SendOtpApiRes {
  token: string;
}

export interface VerifyOtpApiReq {
  otp: string;
  token: string;
}

export interface VerifyOtpApiRes {
  token: string;
}

export interface ForgetPasswordApiReq {
  password: string;
  token: string;
}

export interface GetConfigApiRes {
  token: string;
  user: User;
}
