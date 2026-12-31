import { useEffect, useRef, useState } from "react"
import { useBioStore } from "../store.js"
import { computeProductionRates } from "./autoincrement.js"
import { BiomassIcon, EnergyIcon, PolymerizeTubeIcon, formatGameNumber } from "./icons.js"

const REFUND_ANIMATION_MS = 900

function useRefundCountUp(actualValue, refundAmount, eventKey) {
    const valueRef = useRef(actualValue)
    const [displayValue, setDisplayValue] = useState(actualValue)
    const [animating, setAnimating] = useState(false)
    const [trackedKey, setTrackedKey] = useState(eventKey)

    valueRef.current = actualValue

    if (eventKey !== trackedKey) {
        setTrackedKey(eventKey)
        if (eventKey && refundAmount) {
            setDisplayValue(actualValue - refundAmount)
            setAnimating(true)
        } else {
            setDisplayValue(actualValue)
            setAnimating(false)
        }
    }

    useEffect(() => {
        if (!eventKey || !refundAmount) {
            return
        }

        const start = performance.now()
        let frameId = 0

        const tick = (now) => {
            const progress = Math.min(1, (now - start) / REFUND_ANIMATION_MS)
            const remaining = refundAmount * (1 - progress)
            setDisplayValue(valueRef.current - remaining)
            if (progress < 1) {
                frameId = requestAnimationFrame(tick)
            } else {
                setDisplayValue(valueRef.current)
                setAnimating(false)
            }
        }

        frameId = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(frameId)
    }, [eventKey, refundAmount])

    useEffect(() => {
        if (!animating) {
            setDisplayValue(actualValue)
        }
    }, [actualValue, animating])

    return { displayValue, animating }
}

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

export function Hud({ showEnergy }) {
    const biomass = useBioStore(s => s.biomass);
    const energy = useBioStore(s => s.energy);
    const event = useBioStore(s => s.event);
    const evolvedTraits = useBioStore(s => s.evolvedTraits);
    const organisms = useBioStore(s => s.organisms);
    const evolvedSpecies = useBioStore(s => s.evolvedSpecies);
    const { totalBiomassPerSecond, totalEnergyPerSecond } = computeProductionRates({
        event,
        evolvedTraits,
        organisms,
        evolvedSpecies,
    })
    const biomassRefund = event.refund ? event.refund.biomass : 0
    const energyRefund = event.refund ? event.refund.energy : 0
    const biomassCount = useRefundCountUp(biomass, biomassRefund, event.eventKey)
    const energyCount = useRefundCountUp(energy, showEnergy ? energyRefund : 0, event.eventKey)

    return (
        <div className={`HudBar ${showEnergy ? "HudBarSplit" : ""}`}>
            <div className="HudStat">
                <div className="HudIcon HudIconBiomass">
                    <BiomassIcon />
                </div>
                <div className="HudCopy">
                    <div className="HudLabel">Biomass</div>
                    <div className={`HudValue ${biomassCount.animating ? "HudValueRefund" : ""}`}>{formatGameNumber(biomassCount.displayValue)}</div>
                    <div className={`HudRate ${totalBiomassPerSecond === 0 ? "HudRateMuted" : ""}`}>+{formatGameNumber(totalBiomassPerSecond)} per second</div>
                </div>
            </div>
            {showEnergy &&
                <div className="HudStat">
                    <div className="HudIcon HudIconEnergy">
                        <EnergyIcon />
                    </div>
                    <div className="HudCopy">
                        <div className="HudLabel">Energy</div>
                        <div className={`HudValue HudValueEnergy ${energyCount.animating ? "HudValueRefund HudValueRefundEnergy" : ""}`}>{formatGameNumber(energyCount.displayValue)}</div>
                        <div className={`HudRate ${totalEnergyPerSecond === 0 ? "HudRateMuted" : ""}`}>+{formatGameNumber(totalEnergyPerSecond)} per second</div>
                    </div>
                </div>
            }
        </div>
    )
}

export function Biomass() {
    const biomass = useBioStore(s => s.biomass);
    return (
        <div className="BiomassBlock">
            <div className="ColumnTitle">Biomass:</div>
            <div className="ColumnTitle">{formatGameNumber(biomass)}</div>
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
        biomassPerClick *= trait.biomassMultiplier;
    })
    if (event.name === "Cosmic Radiation") {
        biomassPerClick *= 2;
    }
    const handlePolymerize = (clickEvent) => {
        actions.changeBiomass(biomassPerClick)
        const container = clickEvent.currentTarget.closest(".Polymerization")
        const rect = container.getBoundingClientRect()
        const usedPointer = clickEvent.detail > 0
        const clickX = usedPointer ? clickEvent.clientX : rect.left + rect.width / 2
        const clickY = usedPointer ? clickEvent.clientY : rect.top + rect.height / 2
        setParticles(current => [
            ...current,
            ...createClickParticles(particleCountForClick(biomassPerClick)),
        ])
        setFloaters(current => [
            ...current,
            {
                id: `${Date.now()}-${Math.random()}`,
                amount: biomassPerClick,
                x: clickX - rect.left,
                y: clickY - rect.top,
                dx: Math.round((Math.random() - 0.5) * 28),
            },
        ])
    }
    return (
        <div className = "Polymerization">
            <button className="PolymerizationButton" onClick={handlePolymerize}>
                <PolymerizeTubeIcon className="PolymerizationIcon" />
                <span className="PolymerizationCopy">
                    <span className="PolymerizationLabel">Polymerization</span>
                    <span className="PolymerizationHint">
                        Tap to synthesize
                        <span className="PolymerizationPower">+{formatGameNumber(biomassPerClick)}/tap</span>
                    </span>
                </span>
            </button>
            {particles.map(particle => (
                <img
                    key={particle.id}
                    className="ClickParticle"
                    src={`${process.env.PUBLIC_URL}/graphics/organic.png`}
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
                    style={{
                        "--x": `${floater.x}px`,
                        "--y": `${floater.y}px`,
                        "--dx": `${floater.dx}px`,
                    }}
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

export function Phosphorylation() {
    const actions = useBioStore(s => s.actions);
    const evolvedTraits = useBioStore(s => s.evolvedTraits)
    const event = useBioStore(s => s.event)
    const [particles, setParticles] = useState([])
    const [floaters, setFloaters] = useState([])
    let energyPerClick = 1;
    evolvedTraits.forEach(trait => {
        energyPerClick *= trait.energyMultiplier || 1;
    })
    if (event.name === "Cosmic Radiation") {
        energyPerClick *= 2;
    }
    const handlePhosphorylate = (clickEvent) => {
        actions.changeEnergy(energyPerClick)
        const container = clickEvent.currentTarget.closest(".Phosphorylation")
        const rect = container.getBoundingClientRect()
        const usedPointer = clickEvent.detail > 0
        const clickX = usedPointer ? clickEvent.clientX : rect.left + rect.width / 2
        const clickY = usedPointer ? clickEvent.clientY : rect.top + rect.height / 2
        setParticles(current => [
            ...current,
            ...createClickParticles(particleCountForClick(energyPerClick)),
        ])
        setFloaters(current => [
            ...current,
            {
                id: `${Date.now()}-${Math.random()}`,
                amount: energyPerClick,
                x: clickX - rect.left,
                y: clickY - rect.top,
                dx: Math.round((Math.random() - 0.5) * 28),
            },
        ])
    }
    return (
        <div className="Phosphorylation">
            <button className="PhosphorylationButton" onClick={handlePhosphorylate}>
                <EnergyIcon className="PhosphorylationIcon" />
                <span className="PhosphorylationCopy">
                    <span className="PhosphorylationLabel">Phosphorylation</span>
                    <span className="PhosphorylationHint">
                        Tap to charge ATP
                        <span className="PhosphorylationPower">+{formatGameNumber(energyPerClick)}/tap</span>
                    </span>
                </span>
            </button>
            {particles.map(particle => (
                <img
                    key={particle.id}
                    className="ClickParticle"
                    src={`${process.env.PUBLIC_URL}/graphics/atp.png`}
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
                    className="ClickFloater ClickFloaterEnergy"
                    style={{
                        "--x": `${floater.x}px`,
                        "--y": `${floater.y}px`,
                        "--dx": `${floater.dx}px`,
                    }}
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
            <div className="ColumnTitle">Energy:</div>
            <div className="ColumnTitle">{formatGameNumber(energy)}</div>
        </div>
    )
}
