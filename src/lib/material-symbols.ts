const symbols = [
  "arrow_forward",
  "cancel",
  "check",
  "check_circle",
  "chevron_left",
  "chevron_right",
  "close",
  "diamond",
  "favorite",
  "info",
  "keyboard_arrow_down",
  "keyboard_arrow_up",
  "progress_activity",
  "stars_2",
  "unfold_more",
  "warning",
] as const

export type MaterialSymbol = (typeof symbols)[number]

export const materialSymbolsUrl =
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:FILL@0..1" +
  "&icon_names=" + [...symbols].sort().join(",") + "&display=block"
