export * from "./types";

import {
  ChangePasswordApiReq,
  ForgetPasswordApiReq,
  GetConfigApiRes,
  GetTokenApiRes,
  LoginApiReq,
  LoginApiRes,
  SendOtpApiReq,
  SendOtpApiRes,
  UserRegisterApiReq,
  VerifyOtpApiReq,
  VerifyOtpApiRes,
} from "./types";

import axios from "axios";

const prefix = "/auth";

export const userRegisterApi = (payload: UserRegisterApiReq) => {
  return axios.post(`${prefix}/register`, payload);
};

export const loginApi = (payload: LoginApiReq) => {
  return axios.post<LoginApiRes>(`${prefix}/login`, payload);
};

export const loginByTokenApi = (token: string) => {
  return axios.post<LoginApiRes>(`${prefix}/login/Bearer ${token}`);
};

export const getTokenApi = (userId: string) => {
  return axios.get<GetTokenApiRes>(`${prefix}/token/${userId}`);
};

export const changePasswordApi = (payload: ChangePasswordApiReq) => {
  return axios.patch(`${prefix}/change-password`, payload);
};

export const sendOtpApi = (payload: SendOtpApiReq) => {
  return axios.post<SendOtpApiRes>(`${prefix}/otp`, payload);
};

export const verifyOtpApi = (payload: VerifyOtpApiReq) => {
  return axios.post<VerifyOtpApiRes>(`${prefix}/otp-verify`, payload);
};

export const forgetPasswordApi = (payload: ForgetPasswordApiReq) => {
  return axios.patch(`${prefix}/forget-password`, payload);
};

export const getConfigApi = () => {
  return axios.get<GetConfigApiRes>(`${prefix}/config`);
};
