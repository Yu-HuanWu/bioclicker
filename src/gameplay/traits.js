import { useBioStore } from "../store.js"
import { DisableEvolution } from "./organisms.js";
import { isTouchPreview } from "./touchPreview.js";

export function TraitList() {
  const biomass = useBioStore(s => s.biomass);
  const energy = useBioStore(s => s.energy);
  const traits = useBioStore(s => s.traits);
  const actions = useBioStore(s => s.actions);
  const evolvedTraits = useBioStore(s => s.evolvedTraits)
  const traitDescription = useBioStore(s => s.traitDescription)
  const allTraits = []
  evolvedTraits.forEach(trait => {
    allTraits.push(trait.name)
  })

  const previewTrait = (traitName) => {
    actions.changeTraitDescription(true, traitName)
  }

  const handleTraitMouseEnter = (traitName) => {
    if (!isTouchPreview()) {
      previewTrait(traitName)
    }
  }

  const handleTraitMouseLeave = () => {
    if (!isTouchPreview()) {
      actions.changeTraitDescription(false, 0)
    }
  }

  const handleTraitTapPreview = (event, traitName) => {
    if (!isTouchPreview()) {
      return
    }
    const alreadyPreviewing = traitDescription.hover && traitDescription.trait === traitName
    if (!alreadyPreviewing) {
      event.preventDefault()
      event.stopPropagation()
      previewTrait(traitName)
    }
  }

  return (
    <div>
      <div className="ColumnTitle">Traits</div>
      <ul className="TraitsList">
        {Object.keys(traits)
          .map(key => traits[key])
          .map((trait, i) => {
            let mutationDisabled = DisableEvolution(trait.require)
            if (mutationDisabled) {
              return <div key={i}></div>
            } else {
              return (
                allTraits.includes(trait.name) ?
                <li key={i} 
                    onMouseEnter={() => { handleTraitMouseEnter(trait.name) }}
                    onMouseLeave={handleTraitMouseLeave}
                    onClickCapture={(event) => { handleTraitTapPreview(event, trait.name) }}
                  className="TraitEvolved">
                  <div title={trait.text} className="Mutate">
                    {trait.name}
                  </div>
                </li>
                :
                <li key={i} 
                  onMouseEnter={() => { handleTraitMouseEnter(trait.name) }}
                  onMouseLeave={handleTraitMouseLeave}
                  onClickCapture={(event) => { handleTraitTapPreview(event, trait.name) }}
                  className="TraitUnevolved">
                  <button
                    className="Mutate"
                    disabled={biomass < trait.biomassCost || energy < trait.energyCost}
                    onClick={() => actions.traitEvolution(trait.name)}
                  >
                    {trait.name}
                  </button>
                </li>
              )
            }
          })
        }
      </ul>
    </div>
  );
}
