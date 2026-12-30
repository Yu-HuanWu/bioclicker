import { create } from 'zustand';

const getInitialCounter = () => 0;
const getInitialBiomass = () => 10000;
const getInitialEnergy = () => 0;
const Role = {
    Producer: 1,
    Consumer: 2,
    Decomposer: 3,
}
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
        text: "sac of fat with gene",
        imagePath: "graphics/Protobiont.png",
    },
    "Prokaryote": {
        bps: 5,
        eps: 0,
        biomassCost: 50,
        energyCost: 0,
        name: "Prokaryote",
        require: {
            trait: ["DNA", "Carbohydrate", "Protein"],
            species: "Protobiont",
        },
        role: Role.Consumer,
        text: "no nucleus, no problem",
        imagePath: "graphics/Prokaryote.png",
    },
    "Cyanobacteria": {
        bps: 5,
        eps: 2,
        biomassCost: 50,
        energyCost: 0,
        name: "Cyanobacteria",
        require: {
            trait: "Photosynthesis",
            species: "Prokaryote",
        },
        role: Role.Producer,
        text: "more (sun) power to you",
        imagePath: "graphics/Cyanobacteria.png",
    },
    "Eukaryote": {
        bps: 10,
        eps: 0,
        biomassCost: 200,
        energyCost: 5,
        name: "Eukaryote",
        require: {
            trait: "Nucleus",
            species: "Prokaryote",
        },
        role: Role.Consumer,
        text: "mo nucleus, mo problem",
        imagePath: "graphics/Eukaryote.png",
    },
    "Yeast": {
        bps: 15,
        eps: 0,
        biomassCost: 300,
        energyCost: 10,
        name: "Yeast",
        require: {
            trait: "Nucleus",
            species: "Eukaryote",
        },
        role: Role.Consumer,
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
            species: "Eukaryote",
        },
        role: Role.Producer,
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
            species: "Eukaryote",
        },
        role: Role.Consumer,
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
        text: "totally legal",
        imagePath: "graphics/Seaweed.png",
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
        text: "Is mayonnaise an instrument?",
        imagePath: "",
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
        text: "head, shoulder, nematode~",
        imagePath: "",
    },
    "Lamprey": {
        bps: 100,
        eps: 0,
        biomassCost: 8000,
        energyCost: 3000,
        name: "Lamprey",
        require: {
            trait: "Vertebrate",
            species: "Starfish",
        },
        role: Role.Consumer,
        text: "nothing lame about lamprey!",
        imagePath: "",
    },
    "Shark": {
        bps: 500,
        eps: 0,
        biomassCost: 18000,
        energyCost: 9000,
        name: "Shark",
        require: {
            trait: "Vertebrate",
            species: "Lamprey",
        },
        role: Role.Consumer,
        text: "prehistoric shark, doo doo doo~",
        imagePath: "",
    },
    "Lungfish": {
        bps: 400,
        eps: 0,
        biomassCost: 28000,
        energyCost: 19000,
        name: "Lungfish",
        require: {
            trait: "Lung",
            species: "Shark",
        },
        role: Role.Consumer,
        text: "One small breath for fish, one giant breath for vertebrates.",
        imagePath: "",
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
        text: "Not the first in the sea, but first to see.",
        imagePath: "",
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
        text: "(true) crab rave time~",
        imagePath: "",
    },
    "Lobster": {
        bps: 200,
        eps: 0,
        biomassCost: 3000,
        energyCost: 4500,
        name: "Lobster",
        require: {
            trait: "Exoskeleton",
            species: "Trilobite",
        },
        role: Role.Consumer,
        text: "Let's rock!",
        imagePath: "",
    },
    "False Crab": {
        bps: 200,
        eps: 0,
        biomassCost: 3000,
        energyCost: 4500,
        name: "False Crab",
        require: {
            trait: "Carcinisation",
            species: "Lobster",
        },
        role: Role.Consumer,
        text: "(fake) crab rave time~",
        imagePath: "",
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
        text: "There's nothing to fear except fear itself, and spider.",
        imagePath: " ",
    },
    "Frog": {
        bps: 550,
        eps: 0,
        biomassCost: 34000,
        energyCost: 29000,
        name: "Frog",
        require: {
            trait: "Stratum Corneum",
            species: "Lungfish",
        },
        role: Role.Consumer,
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
            species: "Lungfish",
        },
        role: Role.Consumer,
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
            species: "Lungfish",
        },
        role: Role.Consumer,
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
        text: "Required for Prokaryote. X2 Biomass per tap!",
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
        text: "Required for Prokaryote",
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
        text: "10% chance of getting double Prokaryote per reproduction. X2 Biomass per tap!",
        require: {
            trait: "DNA",
            species: "Prokaryote",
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
        text: "Each new Producer gives energy worth 10% of its cost. X3 Energy per tap!",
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
        text: "Required for Eukaryotes",
        require: {
            trait: "DNA",
            species: "Prokaryote",
        },
    },
    "Endosymbiosis": {
        biomassMultiplier: 1,
        energyMultiplier: 1,
        biomassCost: 400,
        energyCost: 0,
        name: "Endosymbiosis",
        text: "For every Prokaryote reproduction, there is a 10% chance of an Eukaryote reproduction",
        require: {
            trait: "DNA",
            species: "Prokaryote",
        },
    },
    "Mitosis": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 675,
        energyCost: 0,
        name: "Mitosis",
        text: "10% chance of getting double Eukaryotes per asexual reproduction. X2 Biomass per tap!",
        require: {
            trait: "Nucleus",
            species: "Eukaryote",
        },
    },
    "Meiosis": {
        biomassMultiplier: 2,
        energyMultiplier: 1,
        biomassCost: 675,
        energyCost: 0,
        name: "Meiosis",
        text: "10% chance of getting double Eukaryotes per sexual reproduction. X2 Biomass per tap!",
        require: {
            trait: "Nucleus",
            species: "Seaweed",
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
            trait: "Mitosis",
            species: "Eukaryote",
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
        text: "Required for Lamprey",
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
        text: "Required for Lungfish, X2 Energy per tap!",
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
            species: "Lungfish",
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
            species: "Lungfish",
        },
    },
});

const allEvents = {
    0: {
        name: "Cosmic Radiation",
        text: "A burst of cosmic radiation detected!",
        description: "Double biomass and energy per tap!",
        imagePath: "graphics/cosmic_radiation.png",
    },
    1: {
        name: "Ice Age",
        text: "Ash clouds hide the sun. Brr~",
        description: "All organisms ceased biomass and energy production.",
        imagePath: "graphics/ice_age.png",
    },
    2: {
        name: "Sunny",
        text: "Clear skies, steady sunshine.",
        description: "All producers double their biomass and energy production.",
        imagePath: "graphics/sunny.png",
    },
    3: {
        name: "Sunny",
        text: "Clear skies, steady sunshine.",
        description: "All producers double their biomass and energy production.",
        imagePath: "graphics/sunny.png",
    },
}

function evolvedTraitsAffectOrganism(organism, evolvedTraits) {
    const allTraits = []
    evolvedTraits.forEach(trait => {
        allTraits.push(trait.name)
    })

    if (organism.name === "Prokaryote" && allTraits.includes("Endosymbiosis")) {
        return 1
    } else if (organism.role === Role.Producer && allTraits.includes("Respiration")) {
        return 2
    } else if (organism.name === "Prokaryote" && allTraits.includes("Binary Fission")) {
        return 3
    } else if (organism.name === "Eukaryote" && allTraits.includes("Mitosis")) {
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
    actions: {
        increaseCounter() {
            const { counter } = get();
            if (counter >= 10) {
                const currEvent = allEvents[Math.floor(Math.random() * 3)];

                set(()=> ({ 
                    counter: 0, 
                    event: currEvent 
                }))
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
                evolvedTraits: []
            });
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
            const { organisms, actions, evolvedTraits } = get();
            const organism = organisms[organismName];
            const evolvedTraitsAffectingOrganism = evolvedTraitsAffectOrganism(organism, evolvedTraits)

            switch (evolvedTraitsAffectingOrganism) {
                case 1:
                    // endosymbiosis effect: 
                    actions.changeBiomass(-organism.biomassCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName] ) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        if (diceRoll(10)){
                            if (newSpeciesState["Eukaryote"]) {
                                newSpeciesState["Eukaryote"] += 1;
                            } else {
                                newSpeciesState["Eukaryote"] = 1;
                            }
                        }
                        return ({
                            evolvedSpecies: newSpeciesState
                        })
                    });
                    break;
                case 2:
                    // Respiration
                    actions.changeBiomass(-organism.biomassCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName]) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        return ({
                            evolvedSpecies: newSpeciesState,
                            energy: state.energy + Math.floor(organism.biomassCost * 0.1)
                        })
                    })
                    break;
                case 3:
                    // Binary Fission
                    actions.changeBiomass(-organism.biomassCost);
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
                            evolvedSpecies: newSpeciesState
                        })
                    })
                    break;
                case 4:
                    // Mitosis
                    actions.changeBiomass(-organism.biomassCost);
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
                            evolvedSpecies: newSpeciesState
                        })
                    })
                    break;
                // case 4:
                //     // code block
                //     break;
                default:
                    actions.changeBiomass(-organism.biomassCost);
                    actions.changeEnergy(-organism.energyCost);
                    set(state => {
                        const newSpeciesState = state.evolvedSpecies;
                        if (newSpeciesState[organismName]) {
                            newSpeciesState[organismName] += 1;
                        } else {
                            newSpeciesState[organismName] = 1;
                        }
                        return ({
                            evolvedSpecies: newSpeciesState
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
