import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppProvider";
import './App.css';
import { HomePage } from "./pages/HomePage";

export const App = () => {
    return (
        <Router basename={"/"} future={{v7_startTransition: true,v7_relativeSplatPath: true}}>
            <AppProvider>
                <Routes>
                    <Route path="*" element={<HomePage />} />
                </Routes>
            </AppProvider>
        </Router>
    );
};