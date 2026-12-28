import { useBioStore } from "../store.js"

export function Biomass() {
    const biomass = useBioStore(s => s.biomass);
    return (
        <div>
            <div className="ColumnTitle">Current Biomass:</div>
            <div className="ColumnTitle">{biomass}</div>
        </div>
    )
}

export function Polymerization() {
    const actions = useBioStore(s => s.actions);
    const evolvedTraits = useBioStore(s => s.evolvedTraits)
    const event = useBioStore(s => s.event)
    let biomassPerClick = 1;
    evolvedTraits.forEach(trait => {
        biomassPerClick *= trait.multiplier;
    })
    if (event.name === "Cosmic Radiation") {
        biomassPerClick *= 2;
    }
    return (
        <div className = "Polymerization">
            <button className="PolymerizationButton" onClick={() => actions.changeBiomass(biomassPerClick)}>
                <img src="graphics/organic.png" alt="organic molecule" width="100" height="100"/>
            </button>
            Polymerization <br/>
            + {biomassPerClick} per click
        </div>
    );
}

export function Energy() {
    const energy = useBioStore(s => s.energy);
    return (
        <div>
            <div className="ColumnTitle">Current Energy:</div>
            <div className="ColumnTitle">{energy}</div>
        </div>
    )
}
