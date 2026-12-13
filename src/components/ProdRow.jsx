import { useMemo, useState } from "react";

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
            <use href={`/CJwWOmOb.svg#${(ICON_OVERRIDE[name] ?? name).replace(" ", "").replace("'", "")}`}></use>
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
            <use href={`/CJwWOmOb.svg#${PLANET_TYPE_NAMES[typeId]}`}></use>
        </svg>
        <span> {name}</span>
    </span>
};

export const ProdRow = ({materialId, data, gameData}) => {
    const recipes = useMemo(() => gameData.recipesByOutput[materialId], [gameData, materialId]);
    const [selectedRecipe, setSelectedRecipe] = useState(0);

    return <div>
        <MaterialDisplay materialId={materialId} gameData={gameData} />
        <br /><p>Planets:</p>
        {Object.keys(data)
            .map((planetId) => <div style={{display: "flex"}}>
                <PlanetDisplay key={materialId+"-"+planetId} planetId={planetId} gameData={gameData} />: {data[planetId].map((compData) => <div key={materialId+"-"+planetId+"-"+compData.companyId} 
                    className="pe-2 ps-2 me-1 ms-1" style={{
                    backgroundColor: "black",
                    borderRadius: "10%"
                }}>
                    {compData.companyName} (<span style={{color: compData.net > 0 ? "#00DD00" : "#DD0000"}}>{Math.floor(compData.net).toLocaleString()}</span>/d)
                </div>)}
            </div>)}
        <br /><p>Inputs:</p>
        {recipes[selectedRecipe].inputs.map((input) => <MaterialDisplay key={recipes[selectedRecipe].id+"-"+input.id} materialId={input.id} gameData={gameData} />)}
        <hr />
    </div>;
};