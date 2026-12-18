import { Trash2 } from 'lucide-react'
import { useEditorStore } from '../store/editorStore'

export default function Inspector() {
  const { document, selectedId, updateElement, deleteSelected } = useEditorStore()
  const selected = document.elements.find((el) => el.id === selectedId)

  if (!selected) return <aside className="inspector"><div className="panel-heading">Properties</div><div className="empty-inspector">Select an element on the canvas to edit its properties.</div></aside>

  const field = (label: string, key: 'x' | 'y' | 'width' | 'height' | 'fontSize' | 'radius', min = 0) => (
    <label className="field"><span>{label}</span><input type="number" min={min} value={selected[key]} onChange={(e) => updateElement(selected.id, { [key]: Number(e.target.value) })} /></label>
  )

  return (
    <aside className="inspector">
      <div className="panel-heading">Properties <button className="icon-button danger" onClick={deleteSelected} aria-label="Delete selected element"><Trash2 size={16}/></button></div>
      <label className="field"><span>Layer name</span><input value={selected.name} onChange={(e) => updateElement(selected.id, { name: e.target.value })}/></label>
      <div className="field-grid">{field('X', 'x')}{field('Y', 'y')}</div>
      <div className="field-grid">{field('Width', 'width', 1)}{field('Height', 'height', 1)}</div>
      {selected.kind === 'text' || selected.kind === 'button' ? <>
        <label className="field"><span>Text content</span><textarea rows={3} value={selected.text} onChange={(e) => updateElement(selected.id, { text: e.target.value })}/></label>
        {field('Font size', 'fontSize', 8)}
        <label className="field"><span>Text color</span><input type="color" value={selected.color} onChange={(e) => updateElement(selected.id, { color: e.target.value })}/></label>
      </> : null}
      <label className="field"><span>Fill color</span><input type="color" value={selected.fill === 'transparent' ? '#ffffff' : selected.fill} onChange={(e) => updateElement(selected.id, { fill: e.target.value })}/></label>
      {field('Corner radius', 'radius')}
      <label className="field"><span>Opacity · {Math.round(selected.opacity * 100)}%</span><input type="range" min="0" max="1" step="0.05" value={selected.opacity} onChange={(e) => updateElement(selected.id, { opacity: Number(e.target.value) })}/></label>
      <div className="property-hint">Changes are reflected immediately on the canvas.</div>
    </aside>
  )
}