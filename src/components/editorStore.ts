import { create } from 'zustand'
import type { DesignDocument, DesignElement, ElementKind } from '../types'

const STORAGE_KEY = 'clifford-studio.document.v1'
const uid = () => crypto.randomUUID()

const starter: DesignDocument = {
  id: 'starter-document',
  name: 'My first canvas',
  width: 1440,
  height: 900,
  updatedAt: Date.now(),
  elements: [
    { id: 'welcome-title', kind: 'text', name: 'Heading', x: 100, y: 115, width: 650, height: 100, fill: 'transparent', color: '#f8fafc', text: 'Design something great.', fontSize: 64, radius: 0, opacity: 1, zIndex: 1 },
    { id: 'welcome-copy', kind: 'text', name: 'Description', x: 104, y: 230, width: 540, height: 70, fill: 'transparent', color: '#aab5c7', text: 'Your ideas, shaped into thoughtful digital experiences.', fontSize: 22, radius: 0, opacity: 1, zIndex: 2 },
    { id: 'welcome-button', kind: 'button', name: 'Primary button', x: 104, y: 340, width: 190, height: 58, fill: '#6d8cff', color: '#ffffff', text: 'Explore projects', fontSize: 16, radius: 14, opacity: 1, zIndex: 3 },
    { id: 'welcome-card', kind: 'rectangle', name: 'Accent card', x: 820, y: 140, width: 360, height: 330, fill: '#202a3d', color: '#ffffff', text: '', fontSize: 18, radius: 28, opacity: 1, zIndex: 0 }
  ],
}

function loadDocument(): DesignDocument {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return starter
    const parsed = JSON.parse(raw) as DesignDocument
    if (!parsed || !Array.isArray(parsed.elements)) return starter
    return parsed
  } catch { return starter }
}

interface EditorState {
  document: DesignDocument
  selectedId: string | null
  zoom: number
  addElement: (kind: ElementKind) => void
  updateElement: (id: string, patch: Partial<DesignElement>) => void
  selectElement: (id: string | null) => void
  deleteSelected: () => void
  setZoom: (zoom: number) => void
  renameDocument: (name: string) => void
  save: () => void
  reset: () => void
}

export const useEditorStore = create<EditorState>((set, get) => ({
  document: loadDocument(),
  selectedId: null,
  zoom: 0.72,
  addElement: (kind) => {
    const id = uid()
    const defaults: Record<ElementKind, Partial<DesignElement>> = {
      text: { name: 'Text', width: 280, height: 64, fill: 'transparent', color: '#f8fafc', text: 'Your text', fontSize: 32, radius: 0 },
      rectangle: { name: 'Rectangle', width: 220, height: 140, fill: '#334155', color: '#ffffff', text: '', fontSize: 18, radius: 16 },
      ellipse: { name: 'Ellipse', width: 150, height: 150, fill: '#8b5cf6', color: '#ffffff', text: '', fontSize: 18, radius: 100 },
      button: { name: 'Button', width: 180, height: 54, fill: '#6d8cff', color: '#ffffff', text: 'Button', fontSize: 16, radius: 12 },
    }
    const d = get().document
    const element: DesignElement = {
      id, kind, x: 120 + d.elements.length * 18, y: 120 + d.elements.length * 18,
      opacity: 1, zIndex: d.elements.length, ...defaults[kind],
    } as DesignElement
    set({ document: { ...d, elements: [...d.elements, element], updatedAt: Date.now() }, selectedId: id })
  },
  updateElement: (id, patch) => set((state) => ({
    document: {
      ...state.document,
      elements: state.document.elements.map((el) => el.id === id ? { ...el, ...patch } : el),
      updatedAt: Date.now(),
    },
  })),
  selectElement: (selectedId) => set({ selectedId }),
  deleteSelected: () => set((state) => ({
    document: { ...state.document, elements: state.document.elements.filter((el) => el.id !== state.selectedId), updatedAt: Date.now() },
    selectedId: null,
  })),
  setZoom: (zoom) => set({ zoom: Math.min(1.5, Math.max(0.25, zoom)) }),
  renameDocument: (name) => set((state) => ({ document: { ...state.document, name, updatedAt: Date.now() } })),
  save: () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(get().document)) }
    catch (error) { console.error('Unable to save design locally', error) }
  },
  reset: () => set({ document: { ...starter, updatedAt: Date.now() }, selectedId: null }),
}))