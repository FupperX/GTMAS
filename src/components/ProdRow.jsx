import { useMemo, useState } from "react";
import { showMaterial } from "../utils/general";
import { MdKeyboardDoubleArrowDown, MdKeyboardDoubleArrowRight } from "react-icons/md";

const PLANET_TYPE_NAMES = {
    "2": "P_Desert",
    "3": "P_DesertOrange",
    "4": "P_DesertRed",
    "5": "P_GasBlue",
    "6": "P_GasGreen",
    "7": "P_GasMix",
    "8": "P_Lava",
    "9": "P_Ocean",
    "10": "P_WaterGrass1",
    "11": "P_WaterSand1",
    "12": "P_WaterRock1",
    "13": "P_Rock",
    "14": "P_AcidRock",
    "15": "P_GasYellow",
    "16": "P_RockWhite",
    "17": "P_Acid2",
    "18": "P_RockDark",
    "19": "P_WaterGrass2",
    "20": "P_WaterSandFertile"
};

const ICON_OVERRIDE = {
    "Iron": "IronBar",
    "Consumer Electronics": "Electronics"
};

const MaterialDisplay = ({materialId, gameData}) => {
    const name = gameData.materials[materialId].name ?? ("Material " + materialId);

    return <span style={{display: "flex", alignItems: "center"}}>
        <svg className="me-1" style={{height: "20px", width: "20px"}}>
            <use href={`/GTMAS/CJwWOmOb.svg#${(ICON_OVERRIDE[name] ?? name).replace(" ", "").replace("'", "")}`}></use>
        </svg>
        <span> {name}</span>
    </span>
};

const PlanetDisplay = ({planetId, gameData}) => {
    const planet = gameData.planets[planetId];
    const name = planet.name ?? ("Planet " + materialId);
    const typeId = (planet.type ?? "2") + "";

    return <span style={{display: "flex", alignItems: "center"}}>
        <svg className="me-1" style={{height: "20px", width: "20px"}}>
            <use href={`/GTMAS/CJwWOmOb.svg#${PLANET_TYPE_NAMES[typeId]}`}></use>
        </svg>
        <span> {name}</span>
    </span>
};

const ExpandableMaterial = ({recipes, selectedRecipe, input, gameData, productionInfo}) => {
    const [expanded, setExpanded] = useState(false);

    return <div className="me-2" style={{flexGrow: "1"}}>
        <div className="pe-2 ps-2 me-1 ms-1 mt-1 mb-1" style={{
            backgroundColor: "black",
            borderRadius: "5%",
            width: "fit-content",
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            userSelect: "none"
        }} onClick={() => {
            setExpanded(!expanded);
        }}>
            {expanded ? <MdKeyboardDoubleArrowDown className="me-2" /> : <MdKeyboardDoubleArrowRight className="me-2" />}
            <MaterialDisplay key={recipes[selectedRecipe].id+"-"+input.id} materialId={input.id} gameData={gameData} />
        </div>
        <div style={{height: expanded ? "auto" : "0px", interpolateSize: "allow-keywords", transition: "height 0.3s ease"}}>
            <div style={{visibility: expanded ? "visible" : "hidden"}}>
                <ProdRow materialId={input.id} productionInfo={productionInfo} gameData={gameData} />
            </div>
        </div>
    </div>;
};

export const ProdRow = ({materialId, productionInfo, gameData}) => {
    const recipes = useMemo(() => gameData.recipesByOutput[materialId], [gameData, materialId]);
    const [selectedRecipe, setSelectedRecipe] = useState(0);
    
    const data = useMemo(() => productionInfo[materialId], [productionInfo, materialId]);

    const total = useMemo(() => {
        let totalNet = 0;
        Object.values(data).forEach((planetData) => planetData.forEach((compData) => totalNet += compData.net));
        return totalNet;
    }, [data]);

    return <div className="p-2 m-2" style={{width: "100%", border: "1px solid #555555", borderRadius: "2%"}}>
        <MaterialDisplay materialId={materialId} gameData={gameData} />
        <br /><p>Planets:</p>
        <div>
            {Object.keys(data)
                .map((planetId, i) => <div className="pt-1 pb-1" style={{display: "flex", borderTop: (i === 0 ? "1px solid #111111": "none"), borderBottom: "1px solid #111111"}}>
                    <div style={{width: "150px"}}>
                        <PlanetDisplay key={materialId+"-"+planetId} planetId={planetId} gameData={gameData} />
                    </div> <div>
                        {data[planetId].map((compData) => <div key={materialId+"-"+planetId+"-"+compData.companyId} 
                            className="pe-2 ps-2 me-1 ms-1 mt-1 mb-1" style={{
                            backgroundColor: "black",
                            borderRadius: "5%"
                        }}>
                            {compData.companyName} (<span style={{color: compData.net > 0 ? "#00DD00" : "#DD0000"}}>{Math.floor(compData.net).toLocaleString()}</span>/d)
                        </div>)}
                    </div>
                </div>)}
        </div>
        <br /><p>Total Surplus/Deficit: <span style={{color: total > 0 ? "#00DD00" : "#DD0000"}}>{Math.floor(total).toLocaleString()}</span>/d</p>
        <p>Inputs:</p>
        {recipes[selectedRecipe].inputs.filter((input) => !showMaterial(input.id)).map((input) => 
            <MaterialDisplay key={recipes[selectedRecipe].id+"-"+input.id} materialId={input.id} gameData={gameData} />
        )}
        <div style={{display: "flex", width: "100%"}}>
            {recipes[selectedRecipe].inputs.filter((input) => showMaterial(input.id)).map((input) => 
                <ExpandableMaterial recipes={recipes} selectedRecipe={selectedRecipe} input={input} gameData={gameData} productionInfo={productionInfo} />
            )}
        </div>
    </div>;
};