import { useBioStore } from "../store.js"

export function Events() {
  const traitDescription = useBioStore(s => s.traitDescription);
  const traits = useBioStore(s=> s.traits)
  let currTrait = traits[traitDescription.trait]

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
            {currTrait.text} <br/>
            requires: {currTrait.biomassCost} biomass
            {currTrait.energyCost !== 0 &&
              ` and ${currTrait.energyCost} energy`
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
