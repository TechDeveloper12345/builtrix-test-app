export const BASEURL = "http://localhost:8000";
// export const BASEURL = "https://api.vosp.io/api/v1";
export const IMG_BASEURL = "https://d2972xn5bexdta.cloudfront.net";

export const placeholder = "istockphoto-1147544807-612x612.jpg";

export const ADMIN_BASE = "/admin";
export const AUTH_BASE = "/auth";
export const metadata = "/metadata";
export const ADMIN_AUTH = {
  LOGIN: `${AUTH_BASE}/sign-in`,
};

export const SMART_METER_BASE = "/smartmeter";
export const PIE_CHART_BASE = "/breakdown";

export const SMART_METER_ENDPOINTS = {
  SMART_METER: `${SMART_METER_BASE}/energy-consumption`,
};

export const PIE_CHART_ENDPOINTS = {
  PIE_CHART: `${PIE_CHART_BASE}/data`,
  MINUTE_CHART: `${SMART_METER_BASE}/consumption/`,
};
