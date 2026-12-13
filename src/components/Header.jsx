import { Button, Form, Modal, Spinner } from "react-bootstrap";
import '../styles/Header.css';
import { AppState } from "../context/AppProvider";
import { useCallback, useContext, useEffect, useState } from "react";
import { getCompanyInfo } from "../utils/general";

export const Header = () => {
    const [showKeyModal, setShowKeyModal] = useState(false);
    const {companyInfo, companyInfoLoading} = useContext(AppState);

    return <div style={{
        backgroundColor: "#111111",//"#375A7F",
        height: "50px",
        width: "100vw",
        display: "flex",
        alignItems: "center"
    }}>
        <div style={{flexGrow: 1}}></div>
        <div className="me-4 h-100">
            {companyInfoLoading && <button className="header-button">Loading <Spinner size="sm" /></button>}
            {!companyInfoLoading && <button className="header-button" onClick={() => {
                setShowKeyModal(true);
            }}>{companyInfo?.name ?? "Set API Key"}</button>}
        </div>

        <ApiKeyModal show={showKeyModal} onHide={() => setShowKeyModal(false)} />
    </div>;
};

const ApiKeyModal = ({show, onHide}) => {
    const {apiKey, setApiKey, setCompanyInfo, setCompanyInfoLoading} = useContext(AppState);
    const [value, setValue] = useState(apiKey ?? "");
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = useCallback(async () => {
        setError(null);
        setRefreshing(true);
        setCompanyInfoLoading(true);
        
        const info = await getCompanyInfo(value);

        setRefreshing(false);
        setCompanyInfoLoading(false);

        if(!info) {
            setError("Invalid API key"); 
            return;
        }

        if(info.gId !== 63) {
            setError("Insufficient privileges"); 
            return;
        }

        setCompanyInfo(info);
        setApiKey(value);
        onHide();
    }, [value, setApiKey]);

    return <Modal show={show} onHide={onHide} size="md">
        <Modal.Header closeButton>
            <Modal.Title>Set API Key</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white">
            <Form noValidate onSubmit={(e) => {e.preventDefault(); handleSubmit();}}>
                <Form.Group controlId="apikey">
                    <Form.Label><b>Extended</b> API Key</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter your API key"
                        required
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="bg-dark text-white"
                        isInvalid={error || !value?.trim()?.length}
                    />
                    <Form.Control.Feedback type="invalid">
                        {(error && value.length) ? error : "API key is required"}
                    </Form.Control.Feedback>
                    <Button className="mt-3" variant="outline-warning" onClick={handleSubmit}>
                        Submit {refreshing && <Spinner size="sm" />}
                    </Button>
                </Form.Group>
            </Form>
        </Modal.Body>
    </Modal>;
};