import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import Cookies from 'universal-cookie';
import { getCompanyInfo } from "../utils/general";

const AppState = createContext({});
// eslint-disable-next-line react-refresh/only-export-components
export { AppState };

export const AppProvider = ({children}) => {

    const cookies = new Cookies(null, { path: '/' });

    const [apiKey, setApiKeyRaw] = useState(cookies.get('gt-api-key'));
    const setApiKey = useCallback((val) => {
        setApiKeyRaw(val);
        cookies.set('gt-api-key', val);
    }, [setApiKeyRaw]);

    const [companyInfo, setCompanyInfo] = useState(null);
    const [companyInfoLoading, setCompanyInfoLoading] = useState(null);

    useEffect(() => {
        const fetchInfo = async () => {
            setCompanyInfoLoading(true);
            const info = await getCompanyInfo(apiKey);
            setCompanyInfoLoading(false);
    
            if(info?.gId === 63) setCompanyInfo(info);
        };

        if(apiKey?.length) fetchInfo();
    }, [apiKey, setCompanyInfo]);

    const store = useMemo(() => ({
        apiKey, setApiKey,
        companyInfo, setCompanyInfo,
        companyInfoLoading, setCompanyInfoLoading
    }), [
        apiKey, setApiKey,
        companyInfo, setCompanyInfo,
        companyInfoLoading, setCompanyInfoLoading
    ]);

    return (
        <AppState.Provider value={store}>      
            {children}
        </AppState.Provider>
    );
};