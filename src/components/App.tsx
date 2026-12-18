
import { useEffect, useState } from 'react'
import { Layers, MousePointer2, Type, Square, Circle, RectangleHorizontal, Download, Save, Smartphone, Monitor, ZoomIn, ZoomOut, Undo2, Redo2, Menu, PanelRight, Sparkles } from 'lucide-react'
import Canvas from './components/Canvas'
import Inspector from './components/Inspector'
import { useEditorStore } from './store/editorStore'
import type { ElementKind } from './types'

export default function App() {
  const { document, addElement, zoom, setZoom, save, renameDocument, reset } = useEditorStore()
  const [saved, setSaved] = useState(true)
  const [mobilePanel, setMobilePanel] = useState<'layers' | 'properties' | null>(null)

  useEffect(() => {
    setSaved(false)
    const timer = window.setTimeout(() => { save(); setSaved(true) }, 500)
    return () => window.clearTimeout(timer)
  }, [document, save])

  function exportJSON() {
    const blob = new Blob([JSON.stringify(document, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = window.document.createElement('a')
    link.href = url; link.download = `${document.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'design'}.json`
    link.click(); URL.revokeObjectURL(url)
  }

  const add = (kind: ElementKind) => addElement(kind)

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-mark">C</div><span>Clifford Studio</span><small> BETA</small></div>
        <input className="document-name" aria-label="Document name" value={document.name} onChange={(e) => renameDocument(e.target.value)}/>
        <div className="top-actions"><span className="save-state">{saved ? 'Saved locally' : 'Saving…'}</span><button className="toolbar-button" onClick={() => { save(); setSaved(true) }}><Save size={16}/> <span>Save</span></button><button className="toolbar-button primary" onClick={exportJSON}><Download size={16}/> <span>Export JSON</span></button></div>
      </header>

      <div className="workspace">
        <aside className="left-panel">
          <div className="panel-heading"><span>Insert</span><Sparkles size={15}/></div>
          <div className="tool-grid">
            <button onClick={() => add('text')}><Type/><span>Text</span></button>
            <button onClick={() => add('rectangle')}><Square/><span>Rectangle</span></button>
            <button onClick={() => add('ellipse')}><Circle/><span>Ellipse</span></button>
            <button onClick={() => add('button')}><RectangleHorizontal/><span>Button</span></button>
          </div>
          <div className="panel-heading layer-heading"><Layers size={15}/> Layers</div>
          <div className="layer-list">{[...document.elements].reverse().map((el) => <button key={el.id} className="layer-row" onClick={() => { useEditorStore.getState().selectElement(el.id); setMobilePanel('properties') }}><span className="layer-dot"/><span>{el.name}</span></button>)}</div>
          <button className="reset-button" onClick={() => { if (confirm('Reset the canvas to the starter design?')) reset() }}>Reset starter design</button>
        </aside>

        <section className="center-stage">
          <div className="canvas-toolbar">
            <div className="tool-indicator"><MousePointer2 size={15}/> Select</div>
            <div className="canvas-actions"><button title="Zoom out" onClick={() => setZoom(zoom - 0.1)}><ZoomOut size={16}/></button><span>{Math.round(zoom * 100)}%</span><button title="Zoom in" onClick={() => setZoom(zoom + 0.1)}><ZoomIn size={16}/></button><i/><button title="Desktop canvas"><Monitor size={16}/></button><button title="Mobile preview"><Smartphone size={16}/></button></div>
          </div>
          <Canvas/>
          <div className="mobile-dock"><button onClick={() => setMobilePanel(mobilePanel === 'layers' ? null : 'layers')}><Menu size={18}/> Layers</button><button onClick={() => setMobilePanel(mobilePanel === 'properties' ? null : 'properties')}><PanelRight size={18}/> Properties</button></div>
        </section>

        <div className={`right-panel ${mobilePanel === 'properties' ? 'mobile-open' : ''}`}><Inspector/></div>
        {mobilePanel === 'layers' && <div className="mobile-sheet"><div className="panel-heading">Layers <button onClick={() => setMobilePanel(null)}>Close</button></div>{[...document.elements].reverse().map((el) => <button className="layer-row" key={el.id} onClick={() => { useEditorStore.getState().selectElement(el.id); setMobilePanel('properties') }}>{el.name}</button>)}</div>}
      </div>
      <footer className="statusbar"><span>Clifford Studio · Local workspace</span><span>Changes save automatically in this browser</span></footer>
    </main>
  )
}
