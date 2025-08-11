import { axiosClient } from "./axiosClient";
import {
  ADMIN_AUTH,
  metadata,
  PIE_CHART_ENDPOINTS,
  SMART_METER_ENDPOINTS,
} from "../utils/constant";

export const adminLogin = (payload: {} | undefined) => {
  return axiosClient(ADMIN_AUTH.LOGIN, payload, "POST");
};

export const getSmartMeterData = (month: number, year: number) => {
  return axiosClient(
    `${SMART_METER_ENDPOINTS.SMART_METER}?month=${month}&year=${year}`,
    {},
    "GET"
  );
};

export const fetchMapInfo = () => {
  return axiosClient(metadata, {}, "GET");
};

export const fetchPieChartData = () => {
  return axiosClient(PIE_CHART_ENDPOINTS.PIE_CHART, {}, "GET");
};

export const getMinuteChartData = (
  day: number,
  month: number,
  year: number
) => {
  return axiosClient(
    `${PIE_CHART_ENDPOINTS.MINUTE_CHART}?month=${month}&year=${year}&date=${day}`,
    {},
    "GET"
  );
};
