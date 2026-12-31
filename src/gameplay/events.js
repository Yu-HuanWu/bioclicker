import { useLayoutEffect, useRef } from "react"
import { useBioStore } from "../store.js"
import { ArrowDownIcon, ArrowUpIcon, SkullIcon, SparkleIcon, assetPath } from "./icons.js"

function eventTone(event) {
  if (event.tone) {
    return event.tone
  }
  if (event.extinction) {
    return "extinction"
  }
  return ""
}

function EventBannerIcon({ tone }) {
  if (tone === "extinction") {
    return <SkullIcon />
  }
  if (tone === "good") {
    return <ArrowUpIcon />
  }
  if (tone === "bad") {
    return <ArrowDownIcon />
  }
  return <SparkleIcon />
}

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
  const tone = eventTone(event)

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
        className={`TraitDescription CurrentEvent ${tone ? `CurrentEvent-${tone}` : ""}`}>
        <div className="EventBannerIcon">
          <EventBannerIcon tone={tone} />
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
