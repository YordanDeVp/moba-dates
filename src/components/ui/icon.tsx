import type { MaterialSymbol } from "@/lib/material-symbols"
import type { ComponentProps } from "react"

type IconProps = Omit<ComponentProps<"span">, "children"> & {
  name: MaterialSymbol
  size?: number
  filled?: boolean
}

export function Icon({
  name,
  size = 20,
  filled = false,
  className = "",
  style,
  ...props
}: IconProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={`material-symbols-rounded pointer-events-none shrink-0 align-middle ${className}`}
      style={{
        fontSize: size,
        width: "1em",
        height: "1em",
        overflow: "hidden",
        fontVariationSettings: `"FILL" ${filled ? 1 : 0}`,
        ...style,
      }}
    >
      {name}
    </span>
  )
}
