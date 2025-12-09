import { ErrorObject } from "@/shared/entities/error";

export type Params = Record<string, string | number | string[] | boolean>;

const buildQuery = (params?: Params) => {
  if (!params) return "";

  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    
    if (Array.isArray(value)) {
      value.forEach((v) => searchParams.append(key, String(v)));
    } else {
      searchParams.set(key, String(value));
    }
  });

  return "?" + searchParams.toString();
};

const defaultHeader = () => {
  let token = null; 
  if (typeof window !== 'undefined') {
     token = localStorage.getItem("TOKEN");
  }

  let defaultObject: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    defaultObject = Object.assign({ Authorization: `Bearer ${token}` }, defaultObject);
  }

  return defaultObject;
};

const handleResponse = async (res: Response) => {
  const contentType = res.headers.get("content-type");
  const data = contentType?.includes("application/json")
    ? await res.json()
    : await res.text();

  if (!res.ok) {
     throw {
        status: res.status,
        message: data?.message || res.statusText,
        data: data,
      } as ErrorObject;
  }

  return data;
};

const getUrl = (url: string) => {
    if (url.startsWith("http")) return url;
    return `https://dummyjson.com${url}`;
}

export const api = {
  get: (url: string, params?: Params, headers?: HeadersInit) =>
    fetch(`${getUrl(url)}${buildQuery(params)}`, {
      method: "GET",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
    }).then(handleResponse),

  post: (url: string, body?: object, headers?: HeadersInit) =>
    fetch(getUrl(url), {
      method: "POST",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      body: JSON.stringify(body),
    }).then(handleResponse),

  put: (url: string, body?: object, headers?: HeadersInit) =>
    fetch(getUrl(url), {
      method: "PUT",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      body: JSON.stringify(body),
    }).then(handleResponse),

  patch: (url: string, body?: object, headers?: HeadersInit) =>
    fetch(getUrl(url), {
      method: "PATCH",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
      body: JSON.stringify(body),
    }).then(handleResponse),

  delete: (url: string, headers?: HeadersInit) =>
    fetch(getUrl(url), {
      method: "DELETE",
      headers: {
        ...defaultHeader(),
        ...headers,
      },
    }).then(handleResponse),
};