import { createContext, useMemo } from "react";

const AppState = createContext({});
// eslint-disable-next-line react-refresh/only-export-components
export { AppState };

export const AppProvider = ({children}) => {
    const store = useMemo(() => ({}), []);

    return (
        <AppState.Provider value={store}>      
            {children}
        </AppState.Provider>
    );
};