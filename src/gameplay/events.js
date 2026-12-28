import { useBioStore } from "../store.js"

export function Events() {
  const traitDescription = useBioStore(s => s.traitDescription);
  const traits = useBioStore(s=> s.traits)
  const evolvedTraits = useBioStore(s => s.evolvedTraits)
  let currTrait = traits[traitDescription.trait]
  const traitAcquired = evolvedTraits.some(trait => trait.name === traitDescription.trait)

  const event = useBioStore(s => s.event)
  const actions = useBioStore(s => s.actions)

  return (
    <div className="EventPanel">
      <div
        onMouseEnter={() => { actions.changeTraitDescription(false, 0) }}
        className="TraitDescription CurrentEvent">
        {traitDescription.hover ?
          <>
            {traitDescription.trait} <br/>
            {currTrait.text}
            {!traitAcquired &&
              <>
                <br/>
                <span className="TraitCost">
                  requires: {currTrait.biomassCost} biomass
                  {currTrait.energyCost !== 0 &&
                    ` and ${currTrait.energyCost} energy`
                  }
                </span>
              </>
            }
          </>
          :
          <>
            <div>Current Event:</div>
            <div>{event.text}</div>
            <div>{event.description}</div>
          </>
        }
      </div>
      {event.imagePath &&
        <img className="EventImage" src={event.imagePath} alt={event.name} />
      }
    </div>
  )
}
