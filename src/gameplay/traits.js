import { useLayoutEffect, useRef } from "react"
import { useBioStore } from "../store.js"
import { DisableEvolution } from "./organisms.js";
import { TraitIcon, BiomassIcon, EnergyIcon, formatGameNumber } from "./icons.js";

function TraitName({ name }) {
  const nameRef = useRef(null)

  useLayoutEffect(() => {
    const element = nameRef.current
    if (!element) {
      return
    }

    const fitName = () => {
      element.style.fontSize = ""
      element.style.whiteSpace = name.includes(" ") ? "normal" : "nowrap"
      let size = parseFloat(getComputedStyle(element).fontSize)
      const minSize = 7
      while (element.scrollWidth > element.clientWidth + 1 && size > minSize) {
        size -= 0.5
        element.style.fontSize = `${size}px`
      }
    }

    fitName()
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitName)
    }
    window.addEventListener("resize", fitName)
    return () => window.removeEventListener("resize", fitName)
  }, [name])

  return <div ref={nameRef} className="TraitName">{name}</div>
}

function TraitCardBody({ trait, owned, affordable }) {
  return (
    <>
      {owned &&
        <span className="TraitOwnedBadge" aria-hidden="true">✓</span>
      }
      <div className="TraitIconWrap">
        <TraitIcon name={trait.name} />
      </div>
      <TraitName name={trait.name} />
      <div className="TraitEffect">{trait.text}</div>
      <div className="TraitFooter">
        {owned ?
          <span className="TraitOwnedLabel">Owned</span>
          :
          <span className={`TraitPrice ${affordable ? "TraitPriceAffordable" : ""}`}>
            <span className="TraitCostItem">
              <span className="TraitBiomassIcon" aria-label="biomass"><BiomassIcon /></span>
              {formatGameNumber(trait.biomassCost)}
            </span>
            {trait.energyCost !== 0 &&
              <span className="TraitCostItem">
                <span className="TraitEnergyIcon" aria-label="energy"><EnergyIcon /></span>
                {formatGameNumber(trait.energyCost)}
              </span>
            }
          </span>
        }
      </div>
    </>
  )
}

export function TraitList() {
  const biomass = useBioStore(s => s.biomass);
  const energy = useBioStore(s => s.energy);
  const traits = useBioStore(s => s.traits);
  const actions = useBioStore(s => s.actions);
  const evolvedTraits = useBioStore(s => s.evolvedTraits)
  const allTraits = []
  evolvedTraits.forEach(trait => {
    allTraits.push(trait.name)
  })

  return (
    <div className="TraitsPanel">
      <div className="ColumnTitle SectionHeader">Traits</div>
      <ul className="TraitsList">
        {Object.keys(traits)
          .map(key => traits[key])
          .map((trait, i) => {
            let mutationDisabled = DisableEvolution(trait.require)
            if (mutationDisabled) {
              return null
            } else {
              const owned = allTraits.includes(trait.name)
              const affordable = biomass >= trait.biomassCost && energy >= trait.energyCost
              return (
                owned ?
                <li key={i}
                  className="TraitEvolved">
                  <div title={trait.text} className="Mutate">
                    <TraitCardBody trait={trait} owned={true} affordable={false} />
                  </div>
                </li>
                :
                <li key={i}
                  className={`TraitUnevolved ${affordable ? "TraitAffordable" : ""}`}>
                  <button
                    className="Mutate"
                    disabled={biomass < trait.biomassCost || energy < trait.energyCost}
                    onClick={() => actions.traitEvolution(trait.name)}
                  >
                    <TraitCardBody trait={trait} owned={false} affordable={affordable} />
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
