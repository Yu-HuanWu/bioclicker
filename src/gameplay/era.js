import { createPortal } from "react-dom"
import { useBioStore } from "../store.js"
import {
  eraLabel,
  eras,
  formatExtinctionDescription,
  getEraSpecies,
  getEvolvedEraCount,
  getUnlockedExtinctionEvents,
} from "./eras.js"

export function EraButton() {
  const currentEra = useBioStore(s => s.currentEra)
  const actions = useBioStore(s => s.actions)

  return (
    <button
      type="button"
      className="EraButton"
      onClick={() => actions.openEraModal()}
    >
      <span className="EraDot" aria-hidden="true" />
      {eraLabel(currentEra)}
    </button>
  )
}

export function EraModal() {
  const eraModalOpen = useBioStore(s => s.eraModalOpen)
  const eraModalEntering = useBioStore(s => s.eraModalEntering)
  const currentEra = useBioStore(s => s.currentEra)
  const organisms = useBioStore(s => s.organisms)
  const evolvedSpecies = useBioStore(s => s.evolvedSpecies)
  const actions = useBioStore(s => s.actions)

  if (!eraModalOpen) {
    return null
  }

  const era = eras[currentEra]
  const unlockedEvents = getUnlockedExtinctionEvents(currentEra)
  const eraSpeciesCount = getEraSpecies(organisms, currentEra).length
  const evolvedCount = getEvolvedEraCount(organisms, evolvedSpecies, currentEra)

  return createPortal(
    <div
      className="EraModalBackdrop"
      onClick={() => actions.closeEraModal()}
    >
      <div
        className="EraModal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="era-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="EraModalClose"
          aria-label="Close era details"
          onClick={() => actions.closeEraModal()}
        >
          ×
        </button>
        <h2 id="era-modal-title" className="EraModalTitle">
          {eraModalEntering ? `Now Entering ${era.name}` : era.name}
        </h2>
        <p className="EraModalDescription">{era.description}</p>
        <div className="EraModalProgress">
          Evolved {evolvedCount}/{eraSpeciesCount} species
        </div>
        <div className="EraModalSectionTitle">Unlocked Extinction Events</div>
        {unlockedEvents.length === 0 ?
          <div className="EraModalEmpty">None unlocked yet</div>
          :
          <ul className="EraModalEvents">
            {unlockedEvents.map(event => (
              <li key={event.name} className="EraModalEvent">
                <div className="EraModalEventName">{event.name}</div>
                <div className="EraModalEventText">{event.text}</div>
                <div className="EraModalEventDescription">
                  {formatExtinctionDescription(event.description, "30%-60%")}
                </div>
              </li>
            ))}
          </ul>
        }
      </div>
    </div>,
    document.body
  )
}
