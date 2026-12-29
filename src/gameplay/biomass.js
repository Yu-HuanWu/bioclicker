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
        <div className="BiomassBlock">
            <div className="ColumnTitle">Biomass🧪:</div>
            <div className="ColumnTitle">{biomass}</div>
        </div>
    )
}

export function Polymerization() {
    const actions = useBioStore(s => s.actions);
    const evolvedTraits = useBioStore(s => s.evolvedTraits)
    const event = useBioStore(s => s.event)
    const [particles, setParticles] = useState([])
    const [floaters, setFloaters] = useState([])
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
        setFloaters(current => [
            ...current,
            {
                id: `${Date.now()}-${Math.random()}`,
                amount: biomassPerClick,
                dx: Math.round((Math.random() - 0.5) * 28),
            },
        ])
    }
    return (
        <div className = "Polymerization">
            <button className="PolymerizationButton" onClick={handlePolymerize}>
                <span className="PolymerizationIcon" aria-hidden="true">🧪</span>
                <span className="PolymerizationLabel">
                    Polymerization
                </span>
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
            {floaters.map(floater => (
                <span
                    key={floater.id}
                    className="ClickFloater"
                    style={{ "--dx": `${floater.dx}px` }}
                    onAnimationEnd={() => {
                        setFloaters(current => current.filter(item => item.id !== floater.id))
                    }}
                >
                    + {floater.amount}
                </span>
            ))}
        </div>
    );
}

export function Energy() {
    const energy = useBioStore(s => s.energy);
    return (
        <div>
            <div className="ColumnTitle">Energy⚡:</div>
            <div className="ColumnTitle">{energy}</div>
        </div>
    )
}
