function PixelSvg({ className = "", viewBox = "0 0 16 16", children, ...props }) {
  return (
    <svg
      className={`PixelIcon ${className}`.trim()}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function DnaIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="4" y="2" width="2" height="2" fill="#22d3ee"/>
      <rect x="10" y="2" width="2" height="2" fill="#34d399"/>
      <rect x="6" y="4" width="4" height="2" fill="#67e8f9"/>
      <rect x="4" y="6" width="2" height="2" fill="#34d399"/>
      <rect x="10" y="6" width="2" height="2" fill="#22d3ee"/>
      <rect x="6" y="8" width="4" height="2" fill="#34d399"/>
      <rect x="4" y="10" width="2" height="2" fill="#22d3ee"/>
      <rect x="10" y="10" width="2" height="2" fill="#34d399"/>
      <rect x="6" y="12" width="4" height="2" fill="#67e8f9"/>
    </PixelSvg>
  )
}

export function SparkleIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="7" y="1" width="2" height="3" fill="#34d399"/>
      <rect x="7" y="12" width="2" height="3" fill="#34d399"/>
      <rect x="1" y="7" width="3" height="2" fill="#34d399"/>
      <rect x="12" y="7" width="3" height="2" fill="#34d399"/>
      <rect x="5" y="5" width="6" height="6" fill="#22d3ee"/>
      <rect x="6" y="6" width="4" height="4" fill="#a5f3fc"/>
    </PixelSvg>
  )
}

export function SkullIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="5" y="2" width="6" height="1" fill="#fecaca"/>
      <rect x="4" y="3" width="8" height="1" fill="#fca5a5"/>
      <rect x="5" y="3" width="4" height="1" fill="#fecaca"/>
      <rect x="3" y="4" width="10" height="5" fill="#f87171"/>
      <rect x="4" y="9" width="8" height="1" fill="#ef4444"/>
      <rect x="5" y="10" width="6" height="2" fill="#ef4444"/>
      <rect x="5" y="6" width="2" height="2" fill="#450a0a"/>
      <rect x="9" y="6" width="2" height="2" fill="#450a0a"/>
      <rect x="7" y="9" width="2" height="1" fill="#450a0a"/>
      <rect x="5" y="12" width="1" height="2" fill="#fca5a5"/>
      <rect x="7" y="12" width="2" height="2" fill="#fca5a5"/>
      <rect x="10" y="12" width="1" height="2" fill="#fca5a5"/>
    </PixelSvg>
  )
}

export function ArrowUpIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="7" y="2" width="2" height="1" fill="#a7f3d0"/>
      <rect x="6" y="3" width="4" height="1" fill="#6ee7b7"/>
      <rect x="5" y="4" width="6" height="1" fill="#34d399"/>
      <rect x="4" y="5" width="8" height="1" fill="#34d399"/>
      <rect x="3" y="6" width="10" height="1" fill="#10b981"/>
      <rect x="6" y="7" width="4" height="7" fill="#10b981"/>
      <rect x="7" y="4" width="2" height="9" fill="#6ee7b7"/>
    </PixelSvg>
  )
}

export function ArrowDownIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="6" y="2" width="4" height="7" fill="#ea580c"/>
      <rect x="3" y="9" width="10" height="1" fill="#ea580c"/>
      <rect x="4" y="10" width="8" height="1" fill="#f97316"/>
      <rect x="5" y="11" width="6" height="1" fill="#f97316"/>
      <rect x="6" y="12" width="4" height="1" fill="#fb923c"/>
      <rect x="7" y="13" width="2" height="1" fill="#fed7aa"/>
      <rect x="7" y="3" width="2" height="9" fill="#fb923c"/>
    </PixelSvg>
  )
}

export function BiomassIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="5" y="1" width="6" height="2" fill="#cbd5e1"/>
      <rect x="6" y="3" width="4" height="2" fill="#94a3b8"/>
      <rect x="6" y="5" width="4" height="8" fill="#0891b2"/>
      <rect x="7" y="6" width="2" height="6" fill="#22d3ee"/>
      <rect x="7" y="10" width="2" height="2" fill="#a5f3fc"/>
      <rect x="5" y="13" width="6" height="1" fill="#64748b"/>
    </PixelSvg>
  )
}

export function EnergyIcon({ className = "" }) {
  return (
    <PixelSvg className={className}>
      <rect x="9" y="1" width="3" height="2" fill="#fde68a"/>
      <rect x="7" y="3" width="3" height="2" fill="#fbbf24"/>
      <rect x="5" y="5" width="3" height="2" fill="#fbbf24"/>
      <rect x="2" y="7" width="10" height="2" fill="#f59e0b"/>
      <rect x="8" y="9" width="3" height="2" fill="#fbbf24"/>
      <rect x="6" y="11" width="3" height="2" fill="#fde68a"/>
      <rect x="4" y="13" width="3" height="2" fill="#f59e0b"/>
    </PixelSvg>
  )
}

export function PolymerizeTubeIcon({ className = "" }) {
  return (
    <PixelSvg className={`TubeIcon ${className}`.trim()} viewBox="0 0 20 20">
      <rect x="6" y="1" width="8" height="2" fill="#e2e8f0"/>
      <rect x="7" y="3" width="6" height="3" fill="#94a3b8"/>
      <rect x="6" y="6" width="8" height="11" rx="1" fill="#083344"/>
      <rect x="7" y="7" width="6" height="9" fill="#06b6d4"/>
      <rect x="8" y="8" width="2" height="7" fill="#67e8f9"/>
      <rect x="10" y="11" width="2" height="4" fill="#34d399"/>
      <rect x="8" y="4" width="2" height="1" fill="#a5f3fc"/>
      <rect x="11" y="5" width="1" height="1" fill="#6ee7b7"/>
    </PixelSvg>
  )
}

function CarbohydrateIcon() {
  return (
    <PixelSvg>
      <rect x="6" y="2" width="4" height="2" fill="#34d399"/>
      <rect x="4" y="4" width="2" height="2" fill="#34d399"/>
      <rect x="10" y="4" width="2" height="2" fill="#34d399"/>
      <rect x="4" y="6" width="2" height="4" fill="#10b981"/>
      <rect x="10" y="6" width="2" height="4" fill="#10b981"/>
      <rect x="4" y="10" width="2" height="2" fill="#34d399"/>
      <rect x="10" y="10" width="2" height="2" fill="#34d399"/>
      <rect x="6" y="12" width="4" height="2" fill="#34d399"/>
    </PixelSvg>
  )
}

function ProteinIcon() {
  return (
    <PixelSvg>
      <rect x="3" y="4" width="4" height="4" fill="#34d399"/>
      <rect x="7" y="6" width="3" height="3" fill="#6ee7b7"/>
      <rect x="9" y="3" width="4" height="4" fill="#22d3ee"/>
      <rect x="5" y="9" width="4" height="4" fill="#10b981"/>
      <rect x="10" y="9" width="3" height="3" fill="#34d399"/>
    </PixelSvg>
  )
}

function RnaIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="2" width="2" height="12" fill="#22d3ee"/>
      <rect x="6" y="4" width="4" height="2" fill="#34d399"/>
      <rect x="6" y="7" width="3" height="2" fill="#fbbf24"/>
      <rect x="6" y="10" width="4" height="2" fill="#a78bfa"/>
    </PixelSvg>
  )
}

function LipidIcon() {
  return (
    <PixelSvg>
      <rect x="6" y="2" width="4" height="1" fill="#67e8f9"/>
      <rect x="5" y="3" width="6" height="4" fill="#22d3ee"/>
      <rect x="6" y="3" width="2" height="2" fill="#a5f3fc"/>
      <rect x="6" y="7" width="4" height="1" fill="#0891b2"/>
      <rect x="5" y="8" width="2" height="2" fill="#fbbf24"/>
      <rect x="6" y="10" width="2" height="2" fill="#f59e0b"/>
      <rect x="5" y="12" width="2" height="2" fill="#fbbf24"/>
      <rect x="9" y="8" width="2" height="2" fill="#fbbf24"/>
      <rect x="10" y="10" width="2" height="2" fill="#f59e0b"/>
      <rect x="11" y="12" width="2" height="2" fill="#fbbf24"/>
    </PixelSvg>
  )
}

function PhotosynthesisIcon() {
  return (
    <PixelSvg>
      <rect x="7" y="1" width="2" height="2" fill="#fbbf24"/>
      <rect x="7" y="13" width="2" height="2" fill="#fbbf24"/>
      <rect x="1" y="7" width="2" height="2" fill="#fbbf24"/>
      <rect x="13" y="7" width="2" height="2" fill="#fbbf24"/>
      <rect x="5" y="5" width="6" height="6" fill="#34d399"/>
      <rect x="6" y="6" width="4" height="4" fill="#6ee7b7"/>
    </PixelSvg>
  )
}

function BinaryFissionIcon() {
  return (
    <PixelSvg>
      <rect x="2" y="5" width="5" height="6" fill="#22d3ee"/>
      <rect x="3" y="6" width="3" height="4" fill="#67e8f9"/>
      <rect x="9" y="5" width="5" height="6" fill="#34d399"/>
      <rect x="10" y="6" width="3" height="4" fill="#6ee7b7"/>
      <rect x="7" y="7" width="2" height="2" fill="#a5f3fc"/>
    </PixelSvg>
  )
}

function RespirationIcon() {
  return (
    <PixelSvg>
      <rect x="3" y="4" width="4" height="8" fill="#22d3ee"/>
      <rect x="9" y="4" width="4" height="8" fill="#34d399"/>
      <rect x="4" y="6" width="2" height="4" fill="#67e8f9"/>
      <rect x="10" y="6" width="2" height="4" fill="#6ee7b7"/>
      <rect x="7" y="2" width="2" height="3" fill="#fbbf24"/>
    </PixelSvg>
  )
}

function NucleusIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="3" width="8" height="10" fill="#0e7490"/>
      <rect x="3" y="4" width="10" height="8" fill="#0e7490"/>
      <rect x="6" y="6" width="4" height="4" fill="#22d3ee"/>
      <rect x="7" y="7" width="2" height="2" fill="#a5f3fc"/>
    </PixelSvg>
  )
}

function EndosymbiosisIcon() {
  return (
    <PixelSvg>
      <rect x="2" y="3" width="12" height="10" fill="#164e63"/>
      <rect x="4" y="5" width="8" height="6" fill="#22d3ee"/>
      <rect x="6" y="7" width="4" height="2" fill="#34d399"/>
    </PixelSvg>
  )
}

function MitosisIcon() {
  return (
    <PixelSvg>
      <rect x="3" y="3" width="10" height="10" fill="#155e75"/>
      <rect x="7" y="3" width="2" height="10" fill="#67e8f9"/>
      <rect x="4" y="6" width="3" height="4" fill="#22d3ee"/>
      <rect x="9" y="6" width="3" height="4" fill="#34d399"/>
    </PixelSvg>
  )
}

function MeiosisIcon() {
  return (
    <PixelSvg>
      <rect x="2" y="2" width="5" height="5" fill="#22d3ee"/>
      <rect x="9" y="2" width="5" height="5" fill="#34d399"/>
      <rect x="2" y="9" width="5" height="5" fill="#34d399"/>
      <rect x="9" y="9" width="5" height="5" fill="#22d3ee"/>
    </PixelSvg>
  )
}

function MulticellularityIcon() {
  return (
    <PixelSvg>
      <rect x="3" y="3" width="4" height="4" fill="#22d3ee"/>
      <rect x="9" y="3" width="4" height="4" fill="#34d399"/>
      <rect x="3" y="9" width="4" height="4" fill="#34d399"/>
      <rect x="9" y="9" width="4" height="4" fill="#22d3ee"/>
    </PixelSvg>
  )
}

function DifferentiationIcon() {
  return (
    <PixelSvg>
      <rect x="7" y="2" width="2" height="5" fill="#67e8f9"/>
      <rect x="3" y="7" width="10" height="2" fill="#22d3ee"/>
      <rect x="3" y="9" width="2" height="5" fill="#34d399"/>
      <rect x="11" y="9" width="2" height="5" fill="#fbbf24"/>
    </PixelSvg>
  )
}

function WaxyCuticleIcon() {
  return (
    <PixelSvg>
      <rect x="10" y="2" width="1" height="1" fill="#67e8f9"/>
      <rect x="9" y="3" width="3" height="2" fill="#22d3ee"/>
      <rect x="10" y="3" width="1" height="1" fill="#a5f3fc"/>
      <rect x="10" y="5" width="1" height="1" fill="#0891b2"/>
      <rect x="5" y="6" width="5" height="1" fill="#67e8f9"/>
      <rect x="4" y="7" width="2" height="1" fill="#a5f3fc"/>
      <rect x="6" y="7" width="6" height="1" fill="#34d399"/>
      <rect x="3" y="8" width="10" height="1" fill="#34d399"/>
      <rect x="3" y="9" width="10" height="1" fill="#10b981"/>
      <rect x="5" y="9" width="5" height="1" fill="#6ee7b7"/>
      <rect x="4" y="10" width="8" height="1" fill="#10b981"/>
      <rect x="4" y="11" width="6" height="1" fill="#059669"/>
      <rect x="5" y="12" width="3" height="1" fill="#059669"/>
      <rect x="2" y="12" width="2" height="2" fill="#059669"/>
    </PixelSvg>
  )
}

function VascularTissueIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="1" width="8" height="1" fill="#34d399"/>
      <rect x="3" y="2" width="2" height="12" fill="#10b981"/>
      <rect x="3" y="3" width="1" height="10" fill="#34d399"/>
      <rect x="11" y="2" width="2" height="12" fill="#10b981"/>
      <rect x="12" y="3" width="1" height="10" fill="#059669"/>
      <rect x="4" y="14" width="8" height="1" fill="#059669"/>
      <rect x="5" y="2" width="6" height="12" fill="#0f2922"/>
      <rect x="6" y="2" width="2" height="12" fill="#0891b2"/>
      <rect x="6" y="3" width="2" height="2" fill="#22d3ee"/>
      <rect x="6" y="3" width="1" height="1" fill="#a5f3fc"/>
      <rect x="6" y="7" width="2" height="2" fill="#67e8f9"/>
      <rect x="6" y="7" width="1" height="1" fill="#a5f3fc"/>
      <rect x="6" y="11" width="2" height="2" fill="#22d3ee"/>
      <rect x="9" y="2" width="2" height="12" fill="#d97706"/>
      <rect x="9" y="5" width="2" height="2" fill="#fbbf24"/>
      <rect x="9" y="9" width="2" height="2" fill="#fde68a"/>
      <rect x="9" y="12" width="2" height="1" fill="#fbbf24"/>
    </PixelSvg>
  )
}

function SeedsIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="2" width="3" height="2" fill="#34d399"/>
      <rect x="5" y="2" width="1" height="1" fill="#6ee7b7"/>
      <rect x="9" y="2" width="3" height="2" fill="#34d399"/>
      <rect x="10" y="2" width="1" height="1" fill="#6ee7b7"/>
      <rect x="7" y="4" width="2" height="2" fill="#10b981"/>
      <rect x="6" y="6" width="4" height="1" fill="#d97706"/>
      <rect x="5" y="7" width="6" height="1" fill="#f59e0b"/>
      <rect x="4" y="8" width="8" height="1" fill="#f59e0b"/>
      <rect x="4" y="9" width="8" height="2" fill="#fbbf24"/>
      <rect x="5" y="11" width="6" height="1" fill="#f59e0b"/>
      <rect x="6" y="12" width="4" height="1" fill="#d97706"/>
      <rect x="7" y="13" width="2" height="1" fill="#b45309"/>
      <rect x="5" y="8" width="2" height="2" fill="#fde68a"/>
      <rect x="8" y="9" width="2" height="2" fill="#d97706"/>
    </PixelSvg>
  )
}

function ProtostomeIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="3" width="8" height="10" fill="#164e63"/>
      <rect x="6" y="5" width="4" height="3" fill="#22d3ee"/>
      <rect x="7" y="9" width="2" height="3" fill="#34d399"/>
    </PixelSvg>
  )
}

function DeuterostomeIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="3" width="8" height="10" fill="#164e63"/>
      <rect x="7" y="4" width="2" height="3" fill="#34d399"/>
      <rect x="6" y="8" width="4" height="3" fill="#22d3ee"/>
    </PixelSvg>
  )
}

function VertebrateIcon() {
  return (
    <PixelSvg>
      <rect x="7" y="2" width="2" height="12" fill="#e2e8f0"/>
      <rect x="4" y="4" width="8" height="2" fill="#94a3b8"/>
      <rect x="4" y="8" width="8" height="2" fill="#94a3b8"/>
      <rect x="5" y="12" width="6" height="2" fill="#94a3b8"/>
    </PixelSvg>
  )
}

function LungIcon() {
  return (
    <PixelSvg>
      <rect x="7" y="2" width="2" height="4" fill="#cbd5e1"/>
      <rect x="3" y="6" width="4" height="7" fill="#22d3ee"/>
      <rect x="9" y="6" width="4" height="7" fill="#34d399"/>
      <rect x="4" y="8" width="2" height="3" fill="#67e8f9"/>
      <rect x="10" y="8" width="2" height="3" fill="#6ee7b7"/>
    </PixelSvg>
  )
}

function ExoskeletonIcon() {
  return (
    <PixelSvg>
      <rect x="3" y="4" width="10" height="8" fill="#64748b"/>
      <rect x="4" y="5" width="8" height="6" fill="#22d3ee"/>
      <rect x="5" y="3" width="6" height="2" fill="#94a3b8"/>
      <rect x="2" y="7" width="2" height="2" fill="#94a3b8"/>
      <rect x="12" y="7" width="2" height="2" fill="#94a3b8"/>
    </PixelSvg>
  )
}

function CarcinisationIcon() {
  return (
    <PixelSvg>
      <rect x="4" y="6" width="8" height="5" fill="#f97316"/>
      <rect x="2" y="5" width="3" height="2" fill="#fb923c"/>
      <rect x="11" y="5" width="3" height="2" fill="#fb923c"/>
      <rect x="3" y="11" width="2" height="2" fill="#fdba74"/>
      <rect x="11" y="11" width="2" height="2" fill="#fdba74"/>
      <rect x="6" y="4" width="1" height="2" fill="#fed7aa"/>
      <rect x="9" y="4" width="1" height="2" fill="#fed7aa"/>
    </PixelSvg>
  )
}

function CheliceraeIcon() {
  return (
    <PixelSvg>
      <rect x="5" y="4" width="6" height="6" fill="#22d3ee"/>
      <rect x="3" y="10" width="2" height="4" fill="#67e8f9"/>
      <rect x="11" y="10" width="2" height="4" fill="#67e8f9"/>
      <rect x="6" y="2" width="1" height="3" fill="#fbbf24"/>
      <rect x="9" y="2" width="1" height="3" fill="#fbbf24"/>
    </PixelSvg>
  )
}

function TetrapodLimbsIcon() {
  return (
    <PixelSvg>
      <rect x="6" y="5" width="4" height="6" fill="#34d399"/>
      <rect x="2" y="4" width="4" height="2" fill="#22d3ee"/>
      <rect x="10" y="4" width="4" height="2" fill="#22d3ee"/>
      <rect x="2" y="10" width="4" height="2" fill="#22d3ee"/>
      <rect x="10" y="10" width="4" height="2" fill="#22d3ee"/>
    </PixelSvg>
  )
}

function StratumCorneumIcon() {
  return (
    <PixelSvg>
      <rect x="3" y="3" width="10" height="2" fill="#fde68a"/>
      <rect x="3" y="6" width="10" height="2" fill="#fbbf24"/>
      <rect x="3" y="9" width="10" height="2" fill="#d97706"/>
      <rect x="3" y="12" width="10" height="2" fill="#92400e"/>
    </PixelSvg>
  )
}

const TRAIT_ICONS = {
  Carbohydrate: CarbohydrateIcon,
  Protein: ProteinIcon,
  Lipid: LipidIcon,
  RNA: RnaIcon,
  DNA: DnaIcon,
  "Binary Fission": BinaryFissionIcon,
  Photosynthesis: PhotosynthesisIcon,
  Respiration: RespirationIcon,
  Nucleus: NucleusIcon,
  Endosymbiosis: EndosymbiosisIcon,
  Mitosis: MitosisIcon,
  Meiosis: MeiosisIcon,
  Multicellularity: MulticellularityIcon,
  Differentiation: DifferentiationIcon,
  "Waxy Cuticle": WaxyCuticleIcon,
  "Vascular Tissue": VascularTissueIcon,
  Seeds: SeedsIcon,
  Protostome: ProtostomeIcon,
  Deuterostome: DeuterostomeIcon,
  Vertebrate: VertebrateIcon,
  Lung: LungIcon,
  Exoskeleton: ExoskeletonIcon,
  Carcinisation: CarcinisationIcon,
  Chelicerae: CheliceraeIcon,
  "Tetrapod Limbs": TetrapodLimbsIcon,
  "Stratum Corneum": StratumCorneumIcon,
}

export function TraitIcon({ name }) {
  const Icon = TRAIT_ICONS[name] || SparkleIcon
  return <Icon />
}

export function formatGameNumber(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) {
    return "0"
  }
  return Math.floor(number).toLocaleString("en-US")
}

export function assetPath(path) {
  if (!path || !path.trim()) {
    return ""
  }
  if (path.startsWith("http") || path.startsWith("/")) {
    return path
  }
  return `${process.env.PUBLIC_URL}/${path}`
}
