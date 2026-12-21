import type { ComponentType, SVGProps } from "react"
import { Clapperboard, Code, Footprints, Guitar } from "lucide-react"
import { BasketballIcon, PoolBallIcon, SoccerBallIcon } from "@/components/sport-icons"
import { IconBadge, Slide } from "./slide"

type Icon = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>

const interests: { label: string; icon: Icon }[] = [
  { label: "Basketball", icon: BasketballIcon },
  { label: "Track and Field", icon: Footprints },
  { label: "Web Development", icon: Code },
  { label: "Video Making", icon: Clapperboard },
  { label: "Guitar", icon: Guitar },
  { label: "Soccer", icon: SoccerBallIcon },
  { label: "Playing Pool", icon: PoolBallIcon },
]

export function InterestsSlide() {
  return (
    <Slide
      id="interests"
      index={4}
      eyebrow="Interests & Activities"
      title="Interests"
    >
      <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {interests.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4"
          >
            <IconBadge>
              <Icon className="size-5" />
            </IconBadge>
            <span className="font-medium text-ink">{label}</span>
          </li>
        ))}
      </ul>
    </Slide>
  )
}
