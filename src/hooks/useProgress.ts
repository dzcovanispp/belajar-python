import { useSyncExternalStore } from 'react'
import type { ProgressState } from '../types/curriculum'
import { allLessons } from '../data/sections/catalog'

const STORAGE_KEY = 'belajar-python-progress-v1'

const EMPTY: ProgressState = { completed: [], lastLessonId: null }

const knownLessonIds = new Set(allLessons.map((lesson) => lesson.id))

/** Buang id yang bukan materi asli dan id ganda, supaya data tersimpan tidak mengotori progres. */
function cleanCompleted(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  const ids = value.filter(
    (id): id is string => typeof id === 'string' && knownLessonIds.has(id),
  )
  return [...new Set(ids)]
}

function cleanLastLesson(value: unknown): string | null {
  return typeof value === 'string' && knownLessonIds.has(value) ? value : null
}

let state: ProgressState = load()
const listeners = new Set<() => void>()

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return {
      completed: cleanCompleted(parsed.completed),
      lastLessonId: cleanLastLesson(parsed.lastLessonId),
    }
  } catch {
    return EMPTY
  }
}

function save(next: ProgressState) {
  state = next
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // localStorage penuh atau diblokir: progres tetap jalan di memori.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return state
}

/** API progres: dipakai Navbar, Beranda, dan halaman belajar. */
export const progressStore = {
  markComplete(lessonId: string) {
    const completed = state.completed.includes(lessonId)
      ? state.completed
      : [...state.completed, lessonId]
    save({ ...state, completed })
  },

  unmarkComplete(lessonId: string) {
    save({
      ...state,
      completed: state.completed.filter((id) => id !== lessonId),
    })
  },

  setLastLesson(lessonId: string) {
    save({ ...state, lastLessonId: lessonId })
  },

  reset() {
    save({ ...EMPTY, completed: [], lastLessonId: null })
  },
}

export interface ProgressApi {
  completed: string[]
  lastLessonId: string | null
  isCompleted: (lessonId: string) => boolean
  completedCount: number
  /** Ada progres tersimpan (pernah selesai atau pernah membuka materi). */
  hasProgress: boolean
}

export function useProgress(): ProgressApi {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  return {
    completed: snapshot.completed,
    lastLessonId: snapshot.lastLessonId,
    isCompleted: (lessonId: string) => snapshot.completed.includes(lessonId),
    completedCount: snapshot.completed.length,
    hasProgress:
      snapshot.completed.length > 0 || snapshot.lastLessonId !== null,
  }
}
