import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)

    if (typeof window.matchMedia !== "function") {
      update()
      window.addEventListener("resize", update)
      return () => window.removeEventListener("resize", update)
    }

    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    update()

    // Safari < 14 only ships the deprecated addListener API.
    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", update)
      return () => mql.removeEventListener("change", update)
    }

    mql.addListener(update)
    return () => mql.removeListener(update)
  }, [])

  return !!isMobile
}
