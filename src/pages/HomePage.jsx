import { useContext } from "react";
import { Header } from "../components/Header";
import { AppState } from "../context/AppProvider";

export const HomePage = () => {
    const {companyInfo, companyInfoLoading} = useContext(AppState);

    return <div className="vh-100">
        <Header />
        <div className="p-4">
            {!companyInfo && !companyInfoLoading && <p>Set an API key to continue.</p>}
            {companyInfo && <>
                {companyInfo?.name}
            </>}
        </div>
    </div>;
};