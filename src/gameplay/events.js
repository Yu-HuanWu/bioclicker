import { useLayoutEffect, useRef } from "react"
import { useBioStore } from "../store.js"
import { isTouchPreview } from "./touchPreview.js"

function fitTextToBox(element) {
  if (!element) {
    return
  }
  element.style.fontSize = ""
  let size = parseFloat(getComputedStyle(element).fontSize)
  const minSize = 10
  while (
    (element.scrollHeight > element.clientHeight + 1 || element.scrollWidth > element.clientWidth + 1) &&
    size > minSize
  ) {
    size -= 0.5
    element.style.fontSize = `${size}px`
  }
}

export function Events() {
  const traitDescription = useBioStore(s => s.traitDescription);
  const traits = useBioStore(s=> s.traits)
  const evolvedTraits = useBioStore(s => s.evolvedTraits)
  let currTrait = traits[traitDescription.trait]
  const traitAcquired = evolvedTraits.some(trait => trait.name === traitDescription.trait)
  const descriptionRef = useRef(null)

  const event = useBioStore(s => s.event)
  const actions = useBioStore(s => s.actions)

  useLayoutEffect(() => {
    fitTextToBox(descriptionRef.current)
    const handleResize = () => fitTextToBox(descriptionRef.current)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [traitDescription.hover, traitDescription.trait, traitAcquired, event, currTrait])

  return (
    <div className="EventPanel">
      <div
        ref={descriptionRef}
        onMouseEnter={() => { actions.changeTraitDescription(false, 0) }}
        onClick={() => {
          if (isTouchPreview()) {
            actions.changeTraitDescription(false, 0)
          }
        }}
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
            <div className="EventDescription">{event.description}</div>
          </>
        }
      </div>
      {event.imagePath &&
        <img className="EventImage" src={event.imagePath} alt={event.name} />
      }
    </div>
  )
}
