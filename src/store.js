import { create } from 'zustand';
import { Era, Role, applyExtinction, eraAdvancePatch, getEventPool } from './gameplay/eras.js'

const getInitialCounter = () => 0;
const getInitialBiomass = () => 10000;
const getInitialEnergy = () => 0;
const getInitialEra = () => Era.Zero;
const getInitialOrganisms = () => ({
    "Protobiont": {
        bps: 1,
        eps: 0,
        biomassCost: 10,
        energyCost: 0,
        name: "Protobiont",
        require: {
            trait: ["RNA", "Lipid"],
            species: 0,
        },
        role: Role.Consumer,
        era: Era.Zero,
        text: "sac of fat with gene",
        imagePath: "graphics/Protobiont.png",
    },
    "Methanogen": {
        bps: 5,
        eps: 0,
        biomassCost: 50,
        energyCost: 0,
        name: "Methanogen",
        require: {
            trait: ["DNA", "Carbohydrate", "Protein"],
            species: "Protobiont",
        },
        role: Role.Consumer,
        era: Era.I,
        text: "no nucleus, no problem",
        imagePath: "graphics/Methanogen.png",
    },
    "Cyanobacteria": {
        bps: 5,
        eps: 2,
        biomassCost: 50,
        energyCost: 0,
        name: "Cyanobacteria",
        require: {
            trait: "Photosynthesis",
            species: "Methanogen",
        },
        role: Role.Producer,
        era: Era.I,
        text: "more (sun) power to you",
        imagePath: "graphics/Cyanobacteria.png",
    },
    "Amoeba": {
        bps: 10,
        eps: 0,
        biomassCost: 200,
        energyCost: 5,
        name: "Amoeba",
        require: {
            trait: "Nucleus",
            species: "Methanogen",
        },
        role: Role.Consumer,
        era: Era.I,
        text: "mo nucleus, mo problem",
        imagePath: "graphics/Amoeba.png",
    },
    "Yeast": {
        bps: 15,
        eps: 0,
        biomassCost: 300,
        energyCost: 10,
        name: "Yeast",
        require: {
            trait: "Nucleus",
            species: "Amoeba",
        },
        role: Role.Decomposer,
        era: Era.I,
        text: "sun rises from the east, bread rises from the yeast",
        imagePath: "graphics/Yeast.png",
    },
    "Algae": {
        bps: 10,
        eps: 10,
        biomassCost: 1000,
        energyCost: 50,
        name: "Algae",
        require: {
            trait: "Photosynthesis",
            species: "Amoeba",
        },
        role: Role.Producer,
        era: Era.I,
        text: "what's a producer's favorite math? Algae-bra",
        imagePath: "graphics/Algae.png",
    },
    "Sponge": {
        bps: 40,
        eps: 0,
        biomassCost: 1000,
        energyCost: 50,
        name: "Sponge",
        require: {
            trait: "Multicellularity",
            species: "Amoeba",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "are ya ready kids?",
        imagePath: "graphics/Sponge.png",
    },
    "Jellyfish": {
        bps: 90,
        eps: 0,
        biomassCost: 2000,
        energyCost: 100,
        name: "Jellyfish",
        require: {
            trait: "Differentiation",
            species: "Sponge",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "when will peanut butter fish evolve?",
        imagePath: "graphics/Jellyfish.png",
    },
    "Seaweed": {
        bps: 30,
        eps: 30,
        biomassCost: 2000,
        energyCost: 100,
        name: "Seaweed",
        require: {
            trait: "Differentiation",
            species: "Algae",
        },
        role: Role.Producer,
        era: Era.II,
        text: "totally legal",
        imagePath: "graphics/Seaweed.png",
    },
    "Moss": {
        bps: 60,
        eps: 60,
        biomassCost: 4000,
        energyCost: 200,
        name: "Moss",
        require: {
            trait: "Waxy Cuticle",
            species: "Seaweed",
        },
        role: Role.Producer,
        era: Era.II,
        text: "low maintenance, high coverage",
        imagePath: "graphics/Moss.png",
    },
    "Starfish": {
        bps: 40,
        eps: 0,
        biomassCost: 2000,
        energyCost: 1000,
        name: "Starfish",
        require: {
            trait: "Deuterostome",
            species: "Jellyfish",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "Is mayonnaise an instrument?",
        imagePath: "graphics/Starfish.png",
    },
    "Fern": {
        bps: 120,
        eps: 120,
        biomassCost: 8000,
        energyCost: 400,
        name: "Fern",
        require: {
            trait: "Vascular Tissue",
            species: "Moss",
        },
        role: Role.Producer,
        era: Era.II,
        text: "fronds with benefits",
        imagePath: "graphics/Fern.png",
    },
    "Nematode": {
        bps: 40,
        eps: 0,
        biomassCost: 1000,
        energyCost: 2000,
        name: "Nematode",
        require: {
            trait: "Protostome",
            species: "Jellyfish",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "head, shoulder, nematode~",
        imagePath: "graphics/Nematode.png",
    },
    "Coccosteus": {
        bps: 100,
        eps: 0,
        biomassCost: 8000,
        energyCost: 3000,
        name: "Coccosteus",
        require: {
            trait: "Vertebrate",
            species: "Starfish",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "I am coco for Coccosteus!",
        imagePath: "graphics/Coccosteus.png",
    },
    "Shark": {
        bps: 500,
        eps: 0,
        biomassCost: 18000,
        energyCost: 9000,
        name: "Shark",
        require: {
            trait: "Vertebrate",
            species: "Coccosteus",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "prehistoric shark, doo doo doo~",
        imagePath: "",
    },
    "Tiktaalik": {
        bps: 400,
        eps: 0,
        biomassCost: 28000,
        energyCost: 19000,
        name: "Tiktaalik",
        require: {
            trait: "Lung",
            species: "Shark",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "One small breath for fish, one giant breath for vertebrates.",
        imagePath: "graphics/Tiktaalik.png",
    },
    "Trilobite": {
        bps: 100,
        eps: 0,
        biomassCost: 2000,
        energyCost: 3000,
        name: "Trilobite",
        require: {
            trait: "Exoskeleton",
            species: "Nematode",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "Not the first in the sea, but one of the first to see.",
        imagePath: "graphics/Trilobite.png",
    },
    "Crab": {
        bps: 200,
        eps: 0,
        biomassCost: 3000,
        energyCost: 4500,
        name: "Crab",
        require: {
            trait: "Carcinisation",
            species: "Trilobite",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "Crab Rave~",
        imagePath: "graphics/Crab.png",
    },
    "Spider": {
        bps: 250,
        eps: 0,
        biomassCost: 3000,
        energyCost: 4000,
        name: "Spider",
        require: {
            trait: "Chelicerae",
            species: "Trilobite",
        },
        role: Role.Consumer,
        era: Era.II,
        text: "There's nothing to fear except fear itself, and spider.",
        imagePath: "graphics/Spider.png",
    },
    "Pine": {
        bps: 300,
        eps: 300,
        biomassCost: 16000,
        energyCost: 1000,
        name: "Pine",
        require: {
            trait: "Seeds",
            species: "Fern",
        },
        role: Role.Producer,
        era: Era.II,
        text: "cone-fident about dry land",
        imagePath: "graphics/Pine.png",
    },
    "Frog": {
        bps: 550,
        eps: 0,
        biomassCost: 34000,
        energyCost: 29000,
        name: "Frog",
        require: {
            trait: "Stratum Corneum",
            species: "Tiktaalik",
        },
        role: Role.Consumer,
        era: Era.III,
        text: "hello my baby, hello my darling.",
        imagePath: "",
    },
    "Newt": {
        bps: 550,
        eps: 0,
        biomassCost: 34000,
        energyCost: 29000,
        name: "Newt",
        require: {
            trait: "Stratum Corneum",
            species: "Tiktaalik",
        },
        role: Role.Consumer,
        era: Era.III,
        text: "She turned me into a newt, but I got better.",
        imagePath: "",
    },
    "Platypus": {
        bps: 550,
        eps: 0,
        biomassCost: 34000,
        energyCost: 29000,
        name: "Platypus",
        require: {
            trait: "Tetrapod Limbs",
            species: "Tiktaalik",
        },
        role: Role.Consumer,
        era: Era.III,
        text: "Natural's Frankenstein.",
        imagePath: "",
    },
    "": {
        bps: 550,
        eps: 0,
        biomassCost: 34000,
        energyCost: 29000,
        name: "",
        require: {
            trait: "",
            species: "",
        },
        role: Role.Consumer,
        era: Era.II,
        text: " Frankenstein.",
        imagePath: "",
    },
});

const getInitialTraits = () => ({
    "Carbohydrate": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 10,
        energyCost: 0,
        name: "Carbohydrate",
        text: "Required for Energy and RNA",
        require: {
            trait: 0,
            species: 0,
        },
    },
    "Protein": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 20,
        energyCost: 0,
        name: "Protein",
        text: "Required for Methanogen. X2 Biomass per tap!",
        require: {
            trait: 0,
            species: 0,
        },
    },
    "Lipid": {
        biomassMultiplier: 2,
        energyMultiplier: 2,
        biomassCost: 20,
        energyCost: 0,
        name: "Lipid",
        text: "Required for Protobiont. X2 Biomass per tap!",
        require: {
            trait: 0,
            species: 0,
        },
    },
    "RNA": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 15,
        energyCost: 0,
        name: "RNA",
        text: "Required for Protobiont",
        require: {
            trait: "Carbohydrate",
            species: 0,
        },
    },
    "DNA": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 75,
        energyCost: 0,
        name: "DNA",
        text: "Required for Methanogen",
        require: {
            trait: "RNA",
            species: 0,
        },
    },
    "Binary Fission": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 275,
        energyCost: 0,
        name: "Binary Fission",
        text: "10% chance of getting double Methanogen per reproduction. X2 Biomass per tap!",
        require: {
            trait: "DNA",
            species: "Methanogen",
        },
    },
    "Photosynthesis": {
        biomassMultiplier: 2,
        energyMultiplier: 2,
        biomassCost: 300,
        energyCost: 0,
        name: "Photosynthesis",
        text: "Required for Cyanobacteria. X2 Biomass and Energy per tap!",
        require: {
            trait: "RNA",
            species: 0,
        },
    },
    "Respiration": {
        biomassMultiplier: 1,
        energyMultiplier: 3,
        biomassCost: 200,
        energyCost: 300,
        name: "Respiration",
        text: "Each new Producer gives energy worth 10% of its energy cost. X3 Energy per tap!",
        require: {
            trait: "RNA",
            species: 0,
        },
    },
    "Nucleus": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 350,
        energyCost: 0,
        name: "Nucleus",
        text: "Required for Amoebas",
        require: {
            trait: "DNA",
            species: "Methanogen",
        },
    },
    "Endosymbiosis": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 400,
        energyCost: 0,
        name: "Endosymbiosis",
        text: "For every Methanogen reproduction, there is a 10% chance of an Amoeba reproduction",
        require: {
            trait: "DNA",
            species: "Methanogen",
        },
    },
    "Mitosis": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 675,
        energyCost: 0,
        name: "Mitosis",
        text: "10% chance of getting double Amoebas per asexual reproduction. X2 Biomass per tap!",
        require: {
            trait: "Nucleus",
            species: "Amoeba",
        },
    },
    "Meiosis": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 675,
        energyCost: 0,
        name: "Meiosis",
        text: "X2 Biomass per tap!",
        require: {
            trait: "Nucleus",
            species: "Amoeba",
        },
    },
    "Multicellularity": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 1500,
        energyCost: 50,
        name: "Multicellularity",
        text: "Required for Sponge",
        require: {
            trait: ["Mitosis", "Meiosis"],
            species: "Amoeba",
        },
    },
    "Differentiation": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 2000,
        energyCost: 500,
        name: "Differentiation",
        text: "Required for Jellyfish and Seaweed",
        require: {
            trait: "Multicellularity",
            species: "Sponge",
        },
    },
    "Waxy Cuticle": {
        biomassMultiplier: 1,
        energyMultiplier: 2,
        biomassCost: 4000,
        energyCost: 800,
        name: "Waxy Cuticle",
        text: "Required for Moss. X2 Energy per tap!",
        require: {
            trait: "Differentiation",
            species: 0,
        },
    },
    "Vascular Tissue": {
        biomassMultiplier: 2,
        energyMultiplier: 2,
        biomassCost: 12000,
        energyCost: 2500,
        name: "Vascular Tissue",
        text: "Required for Fern. X2 Biomass and Energy per tap!",
        require: {
            trait: "Waxy Cuticle",
            species: 0,
        },
    },
    "Seeds": {
        biomassMultiplier: 1,
        energyMultiplier: 2,
        biomassCost: 28000,
        energyCost: 12000,
        name: "Seeds",
        text: "Required for Pine. X2 Energy per tap!",
        require: {
            trait: "Vascular Tissue",
            species: 0,
        },
    },
    "Protostome": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 3500,
        energyCost: 1000,
        name: "Protostome",
        text: "Required for Nematode. X2 Biomass per tap!",
        require: {
            trait: "Multicellularity",
            species: "Jellyfish",
        },
    },
    "Deuterostome": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 3500,
        energyCost: 1000,
        name: "Deuterostome",
        text: "Required for Starfish. X2 Biomass per tap!",
        require: {
            trait: "Multicellularity",
            species: "Jellyfish",
        },
    },
    "Vertebrate": {
        biomassMultiplier: 1.1,
        energyMultiplier: 1,
        biomassCost: 9000,
        energyCost: 2000,
        name: "Vertebrate",
        text: "Required for Coccosteus",
        require: {
            trait: "Deuterostome",
            species: "Jellyfish",
        },
    },
    "Lung": {
        biomassMultiplier: 1,
        energyMultiplier: 2,
        biomassCost: 19000,
        energyCost: 4000,
        name: "Lung",
        text: "Required for Tiktaalik, X2 Energy per tap!",
        require: {
            trait: "Vertebrate",
            species: "Shark",
        },
    },
    "Exoskeleton": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 19000,
        energyCost: 20000,
        name: "Exoskeleton",
        text: "Required for Trilobite",
        require: {
            trait: "Protostome",
            species: "Nematode",
        },
    },
    "Carcinisation": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 39000,
        energyCost: 60000,
        name: "Carcinisation",
        text: "Required for crab-like creatures",
        require: {
            trait: "Exoskeleton",
            species: "Trilobite",
        },
    },
    "Chelicerae": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 39000,
        energyCost: 60000,
        name: "Chelicerae",
        text: "Required for Spider",
        require: {
            trait: "Exoskeleton",
            species: "Trilobite",
        },
    },
    "Tetrapod Limbs": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 39000,
        energyCost: 60000,
        name: "Tetrapod Limbs",
        text: "Required for Platypus",
        require: {
            trait: "Lung",
            species: "Tiktaalik",
        },
    },
    "Stratum Corneum": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 39000,
        energyCost: 60000,
        name: "Stratum Corneum",
        text: "Required for Frog and Newt",
        require: {
            trait: "Tetrapod Limbs",
            species: "Tiktaalik",
        },
    },
});

const allEvents = [
    {
        name: "Cosmic Radiation",
        text: "A burst of cosmic radiation detected!",
        description: "Double biomass and energy per tap!",
        imagePath: "graphics/cosmic_radiation.png",
        tone: "good",
    },
    {
        name: "Blotted out sky",
        text: "Ash clouds hide the sun. Brr~",
        description: "All Producers cease biomass and energy production.",
        imagePath: "graphics/ash_cloud.png",
        tone: "bad",
    },
    {
        name: "Clear Sky",
        text: "Clear skies, steady sunshine.",
        description: "All producers double their biomass and energy production.",
        imagePath: "graphics/clear_sky.png",
        tone: "good",
    },
    {
        name: "Acid Rain",
        text: "Sulfuric acid rain.",
        description: "Reproduction cost +20%.",
        imagePath: "graphics/acid_rain.png",
        tone: "bad",
    },
]

export function getReproductionCosts(organism, event) {
    const multiplier = event && event.name === "Acid Rain" ? 1.2 : 1
    return {
        biomassCost: Math.floor(organism.biomassCost * multiplier),
        energyCost: Math.floor(organism.energyCost * multiplier),
    }
}

function evolvedTraitsAffectOrganism(organism, evolvedTraits) {
    const allTraits = []
    evolvedTraits.forEach(trait => {
        allTraits.push(trait.name)
    })

    if (organism.name === "Methanogen" && allTraits.includes("Endosymbiosis")) {
        return 1
    } else if (organism.role === Role.Producer && allTraits.includes("Respiration")) {
        return 2
    } else if (organism.name === "Methanogen" && allTraits.includes("Binary Fission")) {
        return 3
    } else if (organism.name === "Amoeba" && allTraits.includes("Mitosis")) {
        return 4
    }
    return 0
}

function diceRoll(percentage) {
    return percentage > Math.floor(Math.random() * 100)
}

export const useBioStore = create((set, get) => ({
    counter: getInitialCounter(),
    event: {},
    biomass: getInitialBiomass(),
    energy: getInitialEnergy(),
    organisms: getInitialOrganisms(),
    traits: getInitialTraits(),
    traitDescription: {"hover": false, "trait": 0},
    evolvedSpecies: {},
    evolvedTraits: [],
    currentEra: getInitialEra(),
    eraModalOpen: false,
    eraModalEntering: false,
    actions: {
        increaseCounter() {
            const { counter, currentEra } = get();
            if (counter >= 10) {
                const eventPool = getEventPool(allEvents, currentEra);
                const currEvent = eventPool[Math.floor(Math.random() * eventPool.length)];

                if (currEvent.extinction) {
                    set(state => ({
                        counter: 0,
                        ...applyExtinction(state, currEvent),
                    }))
                } else {
                    set(()=> ({ 
                        counter: 0, 
                        event: currEvent 
                    }))
                }
            } else {
                set(state => ({
                    counter: state.counter + 1
                }))
            }
        },
        newGame() {
            set({
                biomass: getInitialBiomass(),
                organisms: getInitialOrganisms(),
                evolvedSpecies: {},
                evolvedTraits: [],
                currentEra: getInitialEra(),
                eraModalOpen: false,
                eraModalEntering: false,
            });
        },
        openEraModal() {
            set({ eraModalOpen: true, eraModalEntering: false });
        },
        closeEraModal() {
            set({ eraModalOpen: false, eraModalEntering: false });
        },
        changeBiomass(amount = 1) {
            set(state => ({ biomass: state.biomass + amount }));
        },
        changeEnergy(amount = 1) {
            set(state => ({ energy: state.energy + amount }));
        },
        changeTraitDescription(bool, traitName) {
            set(() => ({ traitDescription: { "hover": bool, "trait": traitName }}))
        },
        speciesEvolution(organismName) {
            const { organisms, actions, evolvedTraits, event } = get();
            const organism = organisms[organismName];
            const { biomassCost, energyCost } = getReproductionCosts(organism, event);
            const evolvedTraitsAffectingOrganism = evolvedTraitsAffectOrganism(organism, evolvedTraits)

            switch (evolvedTraitsAffectingOrganism) {
                case 1:
                    // endosymbiosis effect: 
                    actions.changeBiomass(-biomassCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName] ) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        const addedSpecies = [organismName]
                        if (diceRoll(10)){
                            if (newSpeciesState["Amoeba"]) {
                                newSpeciesState["Amoeba"] += 1;
                            } else {
                                newSpeciesState["Amoeba"] = 1;
                            }
                            addedSpecies.push("Amoeba")
                        }
                        return ({
                            evolvedSpecies: newSpeciesState,
                            ...eraAdvancePatch(state.currentEra, state.organisms, addedSpecies),
                        })
                    });
                    break;
                case 2:
                    // Respiration
                    actions.changeBiomass(-biomassCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName]) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        return ({
                            evolvedSpecies: newSpeciesState,
                            energy: state.energy - energyCost + Math.floor(energyCost * 0.1),
                            ...eraAdvancePatch(state.currentEra, state.organisms, [organismName]),
                        })
                    })
                    break;
                case 3:
                    // Binary Fission
                    actions.changeBiomass(-biomassCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName]) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        if (diceRoll(10)) {
                            newSpeciesState[organismName] += 1;
                        }
                        return ({
                            evolvedSpecies: newSpeciesState,
                            ...eraAdvancePatch(state.currentEra, state.organisms, [organismName]),
                        })
                    })
                    break;
                case 4:
                    // Mitosis
                    actions.changeBiomass(-biomassCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName]) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        if (diceRoll(10)) {
                            newSpeciesState[organismName] += 1;
                        }
                        return ({
                            evolvedSpecies: newSpeciesState,
                            ...eraAdvancePatch(state.currentEra, state.organisms, [organismName]),
                        })
                    })
                    break;
                // case 4:
                //     // code block
                //     break;
                default:
                    actions.changeBiomass(-biomassCost);
                    actions.changeEnergy(-energyCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName]) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        return ({
                            evolvedSpecies: newSpeciesState,
                            ...eraAdvancePatch(state.currentEra, state.organisms, [organismName]),
                        })
                    })
            }
        },
        traitEvolution(traitName) {
            const { traits, actions } = get();
            const trait = traits[traitName];

            actions.changeBiomass(-trait.biomassCost);
            actions.changeEnergy(-trait.energyCost);
            set(state => ({
                evolvedTraits: [...state.evolvedTraits, trait]
            }));
        }
    }
}));

// useBioStore.setState(JSON.parse(window.localStorage.getItem("state")));

// useBioStore.subscribe(state => {
//     const stateCopy = { ...state };
//     delete stateCopy["actions"];
//     window.localStorage.setItem("state", JSON.stringify(stateCopy));
// });
