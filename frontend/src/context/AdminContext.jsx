import { createContext, useContext } from "react";

const AdminContext = createContext({ email: "", name: "Admin", role: "admin" });

export const AdminProvider = AdminContext.Provider;
export const useAdmin = () => useContext(AdminContext);
