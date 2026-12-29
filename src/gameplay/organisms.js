import { useBioStore } from "../store.js"
import { BiomassIcon, EnergyIcon, assetPath, formatGameNumber } from "./icons.js"

export function DisableEvolution(requirement) {
    const evolvedTraits = useBioStore(s => s.evolvedTraits)
    const evolvedSpecies = useBioStore(s => s.evolvedSpecies)
    const allTraits = []
    evolvedTraits.forEach(trait => {
        allTraits.push(trait.name)
    })
    const allSpecies = []
    Object.keys(evolvedSpecies).forEach(speciesName => {
      allSpecies.push(speciesName)
    })
    if ((allTraits.includes(requirement.trait) || requirement.trait === 0) && (allSpecies.includes(requirement.species) || requirement.species === 0)) {
        return false
    }
    return true
}

function hasSpeciesImage(imagePath) {
  return Boolean(imagePath && imagePath.trim())
}

export function OrganismList() {
  const biomass = useBioStore(s => s.biomass);
  const energy = useBioStore(s => s.energy);
  const organisms = useBioStore(s => s.organisms);
  const evolvedSpecies = useBioStore(s => s.evolvedSpecies);
  const actions = useBioStore(s => s.actions);

  return (
    <div className="SpeciesPanel">
      <div className="ColumnTitle SectionHeader">Species</div>
      <div className="OrganismsList">
        {Object.keys(organisms)
          .map(key => organisms[key])
          .map((organism, i) => {
            let evolutionDisabled = DisableEvolution(organism.require)
            const organismCount = evolvedSpecies[organism.name]
            if (evolutionDisabled && organismCount === undefined) {
              return null
            } else {
              return (
                <div key={i}
                title={organism.text}
                className="Organism">
                  <div className="OrganismPortrait">
                    {hasSpeciesImage(organism.imagePath) ?
                      <img src={assetPath(organism.imagePath)} alt={organism.name} />
                      :
                      <span className="OrganismPortraitFallback">{organism.name.slice(0, 1)}</span>
                    }
                  </div>
                  <div className="OrganismInfo">
                    <div className="OrganismHeading">
                      <span className="OrganismName">{organism.name}</span>
                      <span className="OrganismCount">x{formatGameNumber(organismCount || 0)}</span>
                    </div>
                    <span className="OrganismRates">
                      <span className="OrganismRate">
                        +{organism.bps}
                        <span className="OrganismBiomassIcon" aria-label="biomass"><BiomassIcon /></span>
                        per second
                      </span>
                      {organism.eps !== 0 &&
                        <span className="OrganismRate">
                          +{organism.eps}
                          <span className="OrganismEnergyIcon" aria-label="energy"><EnergyIcon /></span>
                          per second
                        </span>
                      }
                    </span>
                    <span className="OrganismCosts">
                      <span className="OrganismCost">
                        Cost:
                        <span className="OrganismBiomassIcon" aria-label="biomass"><BiomassIcon /></span>
                        {formatGameNumber(organism.biomassCost)}
                      </span>
                      {organism.energyCost !== 0 &&
                        <span className="OrganismEnergyCost">
                          <span className="OrganismEnergyIcon" aria-label="energy"><EnergyIcon /></span>
                          {formatGameNumber(organism.energyCost)}
                        </span>
                      }
                    </span>
                  </div>
                  <button
                    className="Reproduce"
                    disabled={evolutionDisabled || (biomass < organism.biomassCost) || (energy < organism.energyCost)}
                    onClick={() => {
                      actions.speciesEvolution(organism.name)
                    }}
                  >
                    Reproduce
                  </button>
                </div>
              )
            }
          })
        }
      </div>
    </div>
  );
}
