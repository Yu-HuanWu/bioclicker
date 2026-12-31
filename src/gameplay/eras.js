export const Role = {
    Producer: 1,
    Consumer: 2,
    Decomposer: 3,
}

export const Era = {
    Zero: 0,
    I: 1,
    II: 2,
    III: 3,
    IV: 4,
    V: 5,
}

export const ERA_NUMERALS = {
    [Era.Zero]: "0",
    [Era.I]: "I",
    [Era.II]: "II",
    [Era.III]: "III",
    [Era.IV]: "IV",
    [Era.V]: "V",
}

export const eras = {
    [Era.Zero]: {
        id: Era.Zero,
        name: "Era 0",
        description: "Prebiotic Chemistry and Protocells",
    },
    [Era.I]: {
        id: Era.I,
        name: "Era I",
        description: "Orgin of Life and Microbial World",
        extinctionEvent: {
            name: "The Great Oxidation",
            text: "Toxic oxygen flooded the atmosphere.",
            description: "All Era I Consumer species get oxidized by {{ insert percentage }}",
            imagePath: "graphics/great_oxidation.png",
            extinction: true,
            tone: "extinction",
            era: Era.I,
            targetRole: Role.Consumer,
        },
    },
    [Era.II]: {
        id: Era.II,
        name: "Era II",
        description: "Explosion of Sea Life & Conquest of Land",
        extinctionEvent: {
            name: "The Great Dying",
            text: "Prolonged volcano eruption changed climate,",
            description: "All Era II species get decimated by {{ insert percentage }}",
            imagePath: "graphics/ice_age.png",
            extinction: true,
            tone: "extinction",
            era: Era.II,
        },
    },
}

export function eraLabel(eraId) {
    return `ERA ${ERA_NUMERALS[eraId] || eraId}`
}

export function getUnlockedExtinctionEvents(currentEra) {
    return Object.values(eras)
        .filter(era => era.extinctionEvent && era.id < currentEra)
        .map(era => era.extinctionEvent)
}

export function getEventPool(baseEvents, currentEra) {
    return [...baseEvents, ...getUnlockedExtinctionEvents(currentEra)]
}

export function getEraSpecies(organisms, eraId) {
    return Object.values(organisms).filter(organism => organism.name && organism.era === eraId)
}

export function getEvolvedEraCount(organisms, evolvedSpecies, eraId) {
    return getEraSpecies(organisms, eraId).filter(organism => evolvedSpecies[organism.name] !== undefined).length
}

export function formatExtinctionDescription(description, percentageLabel) {
    return description.replace("{{ insert percentage }}", percentageLabel)
}

export function rollExtinctionPercent() {
    return 30 + Math.floor(Math.random() * 31)
}

function isTargetedByExtinction(organism, extinctionEvent) {
    if (!organism.name || organism.era !== extinctionEvent.era) {
        return false
    }
    if (extinctionEvent.targetRole && organism.role !== extinctionEvent.targetRole) {
        return false
    }
    return true
}

export function applyExtinction(state, extinctionEvent) {
    const percentage = rollExtinctionPercent()
    const evolvedSpecies = { ...state.evolvedSpecies }
    let biomassRefund = 0
    let energyRefund = 0

    Object.keys(state.organisms).forEach(name => {
        const organism = state.organisms[name]
        if (!isTargetedByExtinction(organism, extinctionEvent)) {
            return
        }
        const count = evolvedSpecies[name] || 0
        const deadCount = Math.floor(count * percentage / 100)
        if (deadCount <= 0) {
            return
        }
        evolvedSpecies[name] = count - deadCount
        biomassRefund += Math.floor(deadCount * organism.biomassCost * 0.5)
        energyRefund += Math.floor(deadCount * organism.energyCost * 0.5)
    })

    return {
        evolvedSpecies,
        biomass: state.biomass + biomassRefund,
        energy: state.energy + energyRefund,
        event: {
            ...extinctionEvent,
            description: formatExtinctionDescription(extinctionEvent.description, `${percentage}%`),
            percentage,
            refund: {
                biomass: biomassRefund,
                energy: energyRefund,
            },
            eventKey: `${extinctionEvent.name}-${Date.now()}-${Math.random()}`,
        },
    }
}

export function eraAdvancePatch(currentEra, organisms, speciesNames) {
    let nextEra = currentEra
    speciesNames.forEach(name => {
        const era = organisms[name] && organisms[name].era
        if (typeof era === "number" && era > nextEra) {
            nextEra = era
        }
    })
    if (nextEra > currentEra) {
        return {
            currentEra: nextEra,
            eraModalOpen: true,
            eraModalEntering: true,
        }
    }
    return {}
}
