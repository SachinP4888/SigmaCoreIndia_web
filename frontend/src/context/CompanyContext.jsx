import { createContext, useContext, useEffect, useState } from "react";
import defaults from "../data/company.json";
import { api } from "../services/api";

// Contact details: defaults from company.json, replaced by what is saved in Admin > Settings.
const CompanyContext = createContext({ company: defaults, setCompany: () => {} });

export function CompanyProvider({ children }) {
    const [company, setCompany] = useState(defaults);

    useEffect(() => {
        api.get("/settings")
            .then((saved) => saved.phone !== undefined && setCompany((c) => ({ ...c, ...saved })))
            .catch(() => {});
    }, []);

    return <CompanyContext.Provider value={{ company, setCompany }}>{children}</CompanyContext.Provider>;
}

export const useCompany = () => useContext(CompanyContext).company;
export const useSetCompany = () => useContext(CompanyContext).setCompany;
export const telLink = (phone) => `tel:${phone.replace(/[^+\d]/g, "")}`;
