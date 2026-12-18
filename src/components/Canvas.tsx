import { useRef, useState } from 'react'
import { useEditorStore } from '../store/editorStore'
import type { DesignElement } from '../types'

export default function Canvas() {
  const { document, selectedId, selectElement, updateElement, zoom } = useEditorStore()
  const canvasRef = useRef<HTMLDivElement>(null)
  const [drag, setDrag] = useState<{ id: string; startX: number; startY: number; originX: number; originY: number } | null>(null)

  function pointerDown(event: React.PointerEvent, element: DesignElement) {
    event.stopPropagation()
    selectElement(element.id)
    const point = event.currentTarget as HTMLElement
    point.setPointerCapture(event.pointerId)
    setDrag({ id: element.id, startX: event.clientX, startY: event.clientY, originX: element.x, originY: element.y })
  }

  function pointerMove(event: React.PointerEvent) {
    if (!drag) return
    updateElement(drag.id, {
      x: Math.max(0, drag.originX + (event.clientX - drag.startX) / zoom),
      y: Math.max(0, drag.originY + (event.clientY - drag.startY) / zoom),
    })
  }

  function pointerUp() { setDrag(null) }

  return (
    <div className="canvas-viewport" onPointerDown={() => selectElement(null)}>
      <div className="canvas-ruler-note">1440 × 900 · Design canvas</div>
      <div
        ref={canvasRef}
        className="design-canvas"
        style={{ width: document.width, height: document.height, transform: `scale(${zoom})` }}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerUp}
        onPointerDown={(e) => e.stopPropagation()}
      >
        {document.elements.map((el) => (
          <div
            key={el.id}
            className={`design-element ${selectedId === el.id ? 'is-selected' : ''}`}
            style={{
              left: el.x, top: el.y, width: el.width, height: el.height,
              background: el.kind === 'text' ? 'transparent' : el.fill,
              color: el.color, fontSize: el.fontSize, borderRadius: el.radius,
              opacity: el.opacity, zIndex: el.zIndex,
              fontWeight: el.kind === 'text' ? 650 : 500,
            }}
            onPointerDown={(e) => pointerDown(e, el)}
            role="button"
            aria-label={`Select ${el.name}`}
            tabIndex={0}
          >
            {el.text}
            {selectedId === el.id && <span className="selection-tag">{el.name}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}