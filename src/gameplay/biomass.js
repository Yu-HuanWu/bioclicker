import { useState } from "react"
import { useBioStore } from "../store.js"

function particleCountForClick(biomassPerClick) {
    return biomassPerClick > 8 ? 10 : biomassPerClick
}

function createClickParticles(count) {
    return Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2
        const distance = 48 + Math.random() * 56
        return {
            id: `${Date.now()}-${Math.random()}`,
            dx: Math.cos(angle) * distance,
            dy: Math.sin(angle) * distance,
        }
    })
}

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
    const [particles, setParticles] = useState([])
    let biomassPerClick = 1;
    evolvedTraits.forEach(trait => {
        biomassPerClick *= trait.multiplier;
    })
    if (event.name === "Cosmic Radiation") {
        biomassPerClick *= 2;
    }
    const handlePolymerize = () => {
        actions.changeBiomass(biomassPerClick)
        setParticles(current => [
            ...current,
            ...createClickParticles(particleCountForClick(biomassPerClick)),
        ])
    }
    return (
        <div className = "Polymerization">
            <button className="PolymerizationButton" onClick={handlePolymerize}>
                <img src="graphics/organic.png" alt="organic molecule" width="100" height="100"/>
            </button>
            {particles.map(particle => (
                <img
                    key={particle.id}
                    className="ClickParticle"
                    src="graphics/organic.png"
                    alt=""
                    style={{
                        "--dx": `${particle.dx}px`,
                        "--dy": `${particle.dy}px`,
                    }}
                    onAnimationEnd={() => {
                        setParticles(current => current.filter(item => item.id !== particle.id))
                    }}
                />
            ))}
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
