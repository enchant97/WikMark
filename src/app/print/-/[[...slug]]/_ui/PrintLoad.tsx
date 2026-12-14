"use client"

import { useEffect } from "react"

export default function PrintLoad() {
  useEffect(() => {
    window.addEventListener("afterprint", () => window.close())
    window.print()
  }, [])
  return null
}
