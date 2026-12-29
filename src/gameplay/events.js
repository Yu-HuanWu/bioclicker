import { useLayoutEffect, useRef } from "react"
import { useBioStore } from "../store.js"
import { SparkleIcon, assetPath } from "./icons.js"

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
  const descriptionRef = useRef(null)
  const event = useBioStore(s => s.event)

  useLayoutEffect(() => {
    fitTextToBox(descriptionRef.current)
    const handleResize = () => fitTextToBox(descriptionRef.current)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [event])

  return (
    <div className="EventPanel">
      <div
        ref={descriptionRef}
        className="TraitDescription CurrentEvent">
        <div className="EventBannerIcon">
          <SparkleIcon />
        </div>
        <div className="EventBannerCopy">
          <div className="EventBannerTitle">{event.text || "Awaiting Event"}</div>
          <div className="EventDescription">{event.description}</div>
        </div>
      </div>
      <div className="EventHero">
        {event.name &&
          <div className="EventNameBadge">{event.name}</div>
        }
        {event.imagePath ?
          <img className="EventImage" src={assetPath(event.imagePath)} alt={event.name} />
          :
          <div className="EventImagePlaceholder" />
        }
      </div>
    </div>
  )
}
