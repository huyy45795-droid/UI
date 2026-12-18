export type ElementKind = 'text' | 'rectangle' | 'ellipse' | 'button'

export interface DesignElement {
  id: string
  kind: ElementKind
  name: string
  x: number
  y: number
  width: number
  height: number
  fill: string
  color: string
  text: string
  fontSize: number
  radius: number
  opacity: number
  zIndex: number
}

export interface DesignDocument {
  id: string
  name: string
  width: number
  height: number
  elements: DesignElement[]
  updatedAt: number
}