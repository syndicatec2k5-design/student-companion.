import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getUniversity, type University } from '@/data/universities'

/**
 * Everything personal stays in this browser: the chosen university and the
 * resources a student has saved. No registration, nothing sent to a server.
 */
const UNI_KEY = 'sc:university'
const SAVED_KEY = 'sc:saved'

type CompanionState = {
  ready: boolean
  university?: University
  campusIndex: number
  setUniversity: (id: string | null) => void
  setCampusIndex: (i: number) => void
  saved: string[]
  toggleSaved: (id: string) => void
  isSaved: (id: string) => boolean
}

const CompanionContext = createContext<CompanionState | null>(null)

export function CompanionProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const [uniId, setUniId] = useState<string | null>(null)
  const [campusIndex, setCampusIndex] = useState(0)
  const [saved, setSaved] = useState<string[]>([])

  useEffect(() => {
    try {
      setUniId(localStorage.getItem(UNI_KEY))
      const raw = localStorage.getItem(SAVED_KEY)
      if (raw) setSaved(JSON.parse(raw) as string[])
    } catch {
      // storage unavailable (private mode) — continue without persistence
    }
    setReady(true)
  }, [])

  const setUniversity = useCallback((id: string | null) => {
    setUniId(id)
    setCampusIndex(0)
    try {
      if (id) localStorage.setItem(UNI_KEY, id)
      else localStorage.removeItem(UNI_KEY)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleSaved = useCallback((id: string) => {
    setSaved((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next))
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const value = useMemo<CompanionState>(
    () => ({
      ready,
      university: getUniversity(uniId),
      campusIndex,
      setUniversity,
      setCampusIndex,
      saved,
      toggleSaved,
      isSaved: (id) => saved.includes(id),
    }),
    [ready, uniId, campusIndex, setUniversity, saved, toggleSaved],
  )

  return <CompanionContext.Provider value={value}>{children}</CompanionContext.Provider>
}

export function useCompanion() {
  const ctx = useContext(CompanionContext)
  if (!ctx) throw new Error('useCompanion must be used inside CompanionProvider')
  return ctx
}
