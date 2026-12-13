import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppProvider";
import { HomePage } from "./pages/HomePage";

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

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