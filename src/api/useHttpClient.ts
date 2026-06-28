/* eslint-disable @typescript-eslint/no-explicit-any */
import APP_CONFIG from "@/config/app-config";
import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { getAccessToken } from "@/utils/index";

const getRefreshToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(APP_CONFIG.REFRESH_TOKEN);
  }
  return null;
};

const setTokens = (accessToken: string, refreshToken: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(APP_CONFIG.ACCESS_TOKEN, accessToken);
    localStorage.setItem(APP_CONFIG.REFRESH_TOKEN, refreshToken);
  }
};

const clearTokens = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(APP_CONFIG.ACCESS_TOKEN);
    localStorage.removeItem(APP_CONFIG.REFRESH_TOKEN);
  }
};

const refreshAuthToken = async () => {
  const refreshToken = getRefreshToken();
  if (!refreshToken) throw new Error("No refresh token available");

  try {
    const response = await axios.post(`${APP_CONFIG.API_URL}/auth/refresh`, {
      refreshToken,
    });
    const { accessToken, refreshToken: newRefreshToken } = response.data;
    setTokens(accessToken, newRefreshToken);
    return accessToken;
  } catch (error) {
    clearTokens();
    throw new Error("Failed to refresh token");
  }
};

// Create static instances once
const defaultAxiosBase = axios.create({
  baseURL: APP_CONFIG.API_URL,
});

const defaultAxiosAuth = axios.create({
  baseURL: APP_CONFIG.API_URL,
});

// Configure static request interceptor
defaultAxiosAuth.interceptors.request.use(
  async (config: InternalAxiosRequestConfig<any>) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Configure static response interceptor
defaultAxiosAuth.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig<any> & {
      _retry?: boolean;
    };

    if (error?.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const newAccessToken = await refreshAuthToken();
        defaultAxiosAuth.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        return defaultAxiosAuth(originalRequest);
      } catch (err) {
        clearTokens();
        if (typeof window !== "undefined") {
          window.location.href = "/";
        }
      }
    }

    return Promise.reject(error);
  }
);

export type ResultHttpClient = {
  get: <T>(
    url: string,
    options?: Record<string, string>,
    requestOptions?: AxiosRequestConfig<any>
  ) => Promise<T>;
  post: <T>(
    url: string,
    data: any,
    options?: Record<string, string>
  ) => Promise<T>;
  put: <T>(
    url: string,
    data: any,
    options?: Record<string, string>
  ) => Promise<T>;
  patch: <T>(
    url: string,
    data: any,
    options?: Record<string, string>
  ) => Promise<T>;
  delete: <T>(
    url: string,
    data: any,
    options?: Record<string, string>
  ) => Promise<T>;
  axiosBase: AxiosInstance;
};

export default function useHttpClient(
  baseURL?: string,
  isConvert?: boolean
): ResultHttpClient {
  const isDefaultBase = !baseURL || baseURL === APP_CONFIG.API_URL;

  const axiosBase = isDefaultBase ? defaultAxiosBase : axios.create({ baseURL });
  const axiosAuth = isDefaultBase ? defaultAxiosAuth : axios.create({ baseURL });

  if (!isDefaultBase) {
    axiosAuth.interceptors.request.use(
      async (config: InternalAxiosRequestConfig<any>) => {
        const token = getAccessToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    axiosAuth.interceptors.response.use(
      (response) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig<any> & {
          _retry?: boolean;
        };

        if (error?.response?.status === 401 && originalRequest && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const newAccessToken = await refreshAuthToken();
            axiosAuth.defaults.headers.common["Authorization"] = `Bearer ${newAccessToken}`;
            originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
            return axiosAuth(originalRequest);
          } catch (err) {
            clearTokens();
            if (typeof window !== "undefined") {
              window.location.href = "/";
            }
          }
        }

        return Promise.reject(error);
      }
    );
  }

  const handleSuccess = (response: any) => {
    if (
      response?.status === 200 ||
      response?.data?.code === "200" ||
      response?.code === "200"
    ) {
      return response.data;
    }
    throw new Error("Request failed");
  };

  const getAuth = <T>(
    url: string,
    headers: Record<string, string> = {},
    requestOptions?: AxiosRequestConfig<any>
  ) => {
    return axiosAuth
      .request({
        url,
        method: "GET",
        headers: { ...headers },
        ...(requestOptions ?? {}),
      })
      .then((e) => {
        if (isConvert) return e as T;
        return handleSuccess(e) as T;
      });
  };

  const postAuth = <T>(
    url: string,
    data: any,
    headers: Record<string, string> = {}
  ) => {
    return axiosAuth
      .request({
        url,
        method: "POST",
        data,
        headers: {
          ...headers,
        },
      })
      .then((e) => (isConvert ? e : handleSuccess(e)) as T);
  };

  const putAuth = <T>(
    url: string,
    data: any,
    headers: Record<string, string> = {}
  ) => {
    return axiosAuth
      .request({
        url,
        method: "PUT",
        data,
        headers: {
          ...headers,
        },
      })
      .then((e) => (isConvert ? e : handleSuccess(e)) as T);
  };

  const patchAuth = <T>(
    url: string,
    data: any,
    headers: Record<string, string> = {}
  ) => {
    return axiosAuth
      .request({
        url,
        method: "PATCH",
        data,
        headers: {
          ...headers,
        },
      })
      .then((e) => (isConvert ? e : handleSuccess(e)) as T);
  };

  const deleteAuth = <T>(
    url: string,
    data: any,
    options: Record<string, string> = {}
  ) => {
    return axiosAuth
      .request({
        url,
        method: "DELETE",
        data,
        headers: {
          ...options,
        },
      })
      .then((e) => (isConvert ? e : handleSuccess(e)) as T);
  };

  return {
    get: getAuth,
    post: postAuth,
    put: putAuth,
    patch: patchAuth,
    delete: deleteAuth,
    axiosBase,
  };
}
