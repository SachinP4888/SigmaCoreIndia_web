import { api } from "./api";

export const getIotOverview = (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
        if (v !== undefined && v !== null && v !== "") qs.set(k, v);
    });
    const query = qs.toString();
    return api.get("/iot" + (query ? "?" + query : ""));
};

export const getIotDeviceDetails = (uid) =>
    api.get("/iot?single=1&uid=" + encodeURIComponent(uid));

export const getIotUserDetails = (userId) =>
    api.get("/iot?userId=" + encodeURIComponent(userId));
