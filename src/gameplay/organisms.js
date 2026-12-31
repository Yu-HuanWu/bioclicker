import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { getReproductionCosts, useBioStore } from "../store.js"
import { BiomassIcon, EnergyIcon, assetPath, formatGameNumber } from "./icons.js"

const PREVIEW_SIZE = 200
const HOLD_MS = 450
const HOLD_MOVE_PX = 12

function previewPosition(anchorRect) {
  const margin = 12
  const touchPreview = window.matchMedia("(hover: none), (pointer: coarse)").matches
  if (touchPreview) {
    return {
      left: Math.max(margin, (window.innerWidth - PREVIEW_SIZE) / 2),
      top: Math.max(margin, (window.innerHeight - PREVIEW_SIZE) / 2),
    }
  }

  let left = anchorRect.right + margin
  if (left + PREVIEW_SIZE > window.innerWidth - margin) {
    left = anchorRect.left - PREVIEW_SIZE - margin
  }
  left = Math.min(Math.max(margin, left), window.innerWidth - PREVIEW_SIZE - margin)

  let top = anchorRect.top + anchorRect.height / 2 - PREVIEW_SIZE / 2
  top = Math.min(Math.max(margin, top), window.innerHeight - PREVIEW_SIZE - margin)
  return { left, top }
}

function SpeciesPortrait({ organism }) {
  const portraitRef = useRef(null)
  const holdTimerRef = useRef(null)
  const holdOriginRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const hasImage = hasSpeciesImage(organism.imagePath)

  const clearHold = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current)
      holdTimerRef.current = null
    }
    holdOriginRef.current = null
  }

  const hidePreview = () => {
    clearHold()
    setPreview(null)
  }

  const showPreview = () => {
    if (!hasImage || !portraitRef.current) {
      return
    }
    const rect = portraitRef.current.getBoundingClientRect()
    setPreview({
      src: assetPath(organism.imagePath),
      name: organism.name,
      ...previewPosition(rect),
    })
  }

  useEffect(() => {
    return () => clearHold()
  }, [])

  return (
    <>
      <div
        ref={portraitRef}
        className={`OrganismPortrait ${hasImage ? "OrganismPortraitPreviewable" : ""}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            showPreview()
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") {
            hidePreview()
          }
        }}
        onPointerDown={(event) => {
          if (!hasImage || event.pointerType === "mouse") {
            return
          }
          holdOriginRef.current = { x: event.clientX, y: event.clientY }
          event.currentTarget.setPointerCapture(event.pointerId)
          holdTimerRef.current = setTimeout(showPreview, HOLD_MS)
        }}
        onPointerMove={(event) => {
          if (!holdOriginRef.current) {
            return
          }
          const dx = event.clientX - holdOriginRef.current.x
          const dy = event.clientY - holdOriginRef.current.y
          if (Math.hypot(dx, dy) > HOLD_MOVE_PX) {
            hidePreview()
          }
        }}
        onPointerUp={(event) => {
          if (event.pointerType !== "mouse") {
            hidePreview()
          }
        }}
        onPointerCancel={(event) => {
          if (event.pointerType !== "mouse") {
            hidePreview()
          }
        }}
        onContextMenu={(event) => {
          if (hasImage) {
            event.preventDefault()
          }
        }}
      >
        {hasImage ?
          <img src={assetPath(organism.imagePath)} alt={organism.name} draggable="false" />
          :
          <span className="OrganismPortraitFallback">{organism.name.slice(0, 1)}</span>
        }
      </div>
      {preview &&
        createPortal(
          <div
            className="SpeciesImagePreview"
            style={{ left: preview.left, top: preview.top }}
            role="img"
            aria-label={preview.name}
          >
            <img src={preview.src} alt="" />
          </div>,
          document.body
        )
      }
    </>
  )
}

function hasRequiredTraits(allTraits, requiredTrait) {
    if (requiredTrait === 0) {
        return true
    }
    if (Array.isArray(requiredTrait)) {
        return requiredTrait.every(trait => allTraits.includes(trait))
    }
    return allTraits.includes(requiredTrait)
}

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
    if (hasRequiredTraits(allTraits, requirement.trait) && (allSpecies.includes(requirement.species) || requirement.species === 0)) {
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
  const event = useBioStore(s => s.event);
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
            const { biomassCost, energyCost } = getReproductionCosts(organism, event)
            if (evolutionDisabled && organismCount === undefined) {
              return null
            } else {
              return (
                <div key={i}
                title={organism.text}
                className="Organism">
                  <SpeciesPortrait organism={organism} />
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
                        {formatGameNumber(biomassCost)}
                      </span>
                      {organism.energyCost !== 0 &&
                        <span className="OrganismEnergyCost">
                          <span className="OrganismEnergyIcon" aria-label="energy"><EnergyIcon /></span>
                          {formatGameNumber(energyCost)}
                        </span>
                      }
                    </span>
                  </div>
                  <button
                    className="Reproduce"
                    disabled={evolutionDisabled || (biomass < biomassCost) || (energy < energyCost)}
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
