import { useContext, useEffect, useState } from "react";
import { Header } from "../components/Header";
import { AppState } from "../context/AppProvider";
import { Spinner } from "react-bootstrap";
import { fetchWithToken, getGuildProduction, showMaterial } from "../utils/general";
import { ProdRow } from "../components/ProdRow";

const processInfo = (info) => {
    if(!info?.entries?.length) return null;

    const byMaterial = {};

    for(const companyData of info.entries) {
        const companyId = companyData.company_id;
        const companyName = companyData.company_name;
        
        for(const baseData of companyData.computed_bases) {
            const planetId = baseData.planet_id;

            for(const prodData of baseData.production) {
                const materialId = prodData.material_id;
                const produced = prodData.produced;
                const consumed = prodData.consumed;
                const net = produced - consumed;

                if(!byMaterial[materialId]) byMaterial[materialId] = {};
                if(!byMaterial[materialId][planetId]) byMaterial[materialId][planetId] = [];
                
                byMaterial[materialId][planetId].push({
                    companyId, companyName, produced, consumed, net
                });
            }
        }
    }

    return byMaterial;
};

const arrToMap = (arr) => {
    const map = {};
    arr.forEach((obj) => map[obj.id] = obj);
    return map;
};

const recipesByOutput = (recipes) => {
    const map = {};
    recipes.forEach((rec) => {
        if(!map[rec.output.id]) map[rec.output.id] = [];
        map[rec.output.id].push(rec);
    });
    return map;
};

export const HomePage = () => {
    const {apiKey, companyInfo, companyInfoLoading} = useContext(AppState);
    const [productionInfo, setProductionInfo] = useState(null);
    const [loading, setLoading] = useState(false);

    const [gameData, setGameData] = useState(null);

    useEffect(() => {
        const fetchInfo = async () => {
            setLoading(true);
            
            const [materials, recipes, planets, info] = await Promise.all([
                fetchWithToken("public/catalog/materials", apiKey),
                fetchWithToken("public/catalog/recipes", apiKey),
                fetchWithToken("public/catalog/planets", apiKey),
                getGuildProduction(apiKey)
            ]);

            setLoading(false);
    
            if(materials, recipes, planets) {
                setGameData({
                    materials: arrToMap(materials), 
                    recipes: arrToMap(recipes), 
                    recipesByOutput: recipesByOutput(recipes), 
                    planets: arrToMap(planets)
                });
            }
            if(info) setProductionInfo(processInfo(info));
        };

        if(apiKey?.length && companyInfo) fetchInfo();
    }, [apiKey, companyInfo, setProductionInfo, setLoading]);

    return <div className="vh-100" style={{overflowY: "hidden"}}>
        <Header />
        <div className="p-4" style={{height: "100%", overflowY: "scroll"}}>
            {(companyInfoLoading || loading) && <Spinner />}
            {!companyInfo && !companyInfoLoading && <p>Set an API key to continue.</p>}
            {productionInfo && gameData && <div>
                <h1>Satellite Heavy Injection Team - Guild Production</h1>

                {Object.keys(productionInfo)
                    .filter((materialId) => showMaterial(materialId))
                    .map((materialId) => <div style={{paddingBottom: "30px", marginBottom: "30px", borderBottom: "1px solid #BBBBBB"}}>
                        <ProdRow key={materialId} materialId={materialId} productionInfo={productionInfo} gameData={gameData} />
                    </div>)}
            </div>}
        </div>
    </div>;
};