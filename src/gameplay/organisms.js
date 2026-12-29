import { useBioStore } from "../store.js"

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

export function OrganismList() {
  const biomass = useBioStore(s => s.biomass);
  const energy = useBioStore(s => s.energy);
  const organisms = useBioStore(s => s.organisms);
  const evolvedSpecies = useBioStore(s => s.evolvedSpecies);
  const actions = useBioStore(s => s.actions);

  return (
    <div>
      <div className="ColumnTitle">Species</div>
      <div className="OrganismsList">
        {Object.keys(organisms)
          .map(key => organisms[key])
          .map((organism, i) => {
            let evolutionDisabled = DisableEvolution(organism.require)
            const organismCount = evolvedSpecies[organism.name]
            if (evolutionDisabled && organismCount === undefined) {
              return <div key={i}></div>
            } else {
              return (
                <div key={i}
                title={organism.text}
                className="Organism">
                  <img src={organism.imagePath} alt={organism.name} width="100" height="100" />
                  <div className="OrganismInfo">
                    <span className="OrganismName">{organism.name}</span> <br/>
                    <span className="OrganismCosts">
                      <span className="OrganismCost">
                        <span className="OrganismBiomassIcon" aria-label="biomass">🧪</span>
                        {organism.biomassCost}
                      </span>
                      {organism.energyCost !== 0 &&
                        <span className="OrganismEnergyCost">
                          <span className="OrganismEnergyIcon" aria-label="energy">⚡</span>
                          {organism.energyCost}
                        </span>
                      }
                    </span> <br/>
                    <span className="OrganismRates">
                      <span className="OrganismRate">
                        +{organism.bps}
                        <span className="OrganismBiomassIcon" aria-label="biomass">🧪</span>
                        /s
                      </span>
                      {organism.eps !== 0 &&
                        <span className="OrganismRate">
                          +{organism.eps}
                          <span className="OrganismEnergyIcon" aria-label="energy">⚡</span>
                          /s
                        </span>
                      }
                    </span>
                  </div>
                  <div className="OrganismCount">
                    <strong>X {organismCount}</strong>
                  </div>
                  <button
                    className="Reproduce"
                    disabled={evolutionDisabled || (biomass < organism.biomassCost) || (energy < organism.energyCost)}
                    onClick={() => {
                      actions.speciesEvolution(organism.name)
                    }}
                  >
                    <img src="graphics/reproduce.png" alt="Reproduce" />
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
