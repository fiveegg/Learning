import React, { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Keyboard from './Keyboard.jsx'
import './demo.css'

const styles = [
  ['flat', '平面', 'M2 14V6H24V14'],
  ['bevel', '倒角', 'M2 14 6 5H20L24 14'],
  ['scoop', '凹面', 'M2 14 6 4Q13 10 20 4L24 14'],
]
const words = 'the to this that there thanks hello how have happy world work with keyboard keycap keys design depth react read really code cool can love light'.split(' ')
const lastWord = text => text.match(/[a-z]+$/i)?.[0] || ''
const segmenter = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null

function App() {
  const field = useRef(null)
  const [held, setHeld] = useState([])
  const [prefix, setPrefix] = useState('')
  const [filled, setFilled] = useState(false)
  const [dark, setDark] = useState(false)
  const [surface, setSurface] = useState('scoop')
  const matches = words.filter(w => w.startsWith(prefix.toLowerCase()) && w !== prefix.toLowerCase())
  const choices = [...new Set([...matches, 'the', 'to', 'and'])]
  const suggestions = [prefix || 'The', ...choices.slice(0, 2)]

  function sync() {
    const el = field.current
    setPrefix(lastWord(el.value.slice(0, el.selectionStart)))
    setFilled(el.value.length > 0)
  }

  // 用 textarea 的原生选区，点击键帽时也能在句子中间插入、替换和删除。
  function type(value, replaceWord = false) {
    const el = field.current
    el.focus({ preventScroll: true })
    let start = el.selectionStart
    const end = el.selectionEnd
    const before = el.value.slice(0, start)
    if (replaceWord) start -= lastWord(before).length
    if (value === 'Backspace') {
      if (start === end && start) {
        const cluster = segmenter?.segment(before).containing(start - 1)?.segment
        start -= (cluster || Array.from(before).at(-1)).length
      }
      value = ''
    }
    el.setRangeText(value === 'Enter' ? '\n' : value, start, end, 'end')
    if (el.selectionEnd === el.value.length) el.scrollTop = el.scrollHeight
    sync()
  }

  function highlight(e, down) {
    if (e.isComposing || e.repeat || (down && (e.ctrlKey || e.metaKey || e.altKey))) return
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
    setHeld(prev => down ? [...new Set([...prev, key])] : prev.filter(k => k !== key))
  }

  return (
    <main data-theme={dark ? 'dark' : 'light'}>
      <div className="sample">
        <div className="editor">
          <textarea autoFocus ref={field} rows={2} spellCheck={false} inputMode="none"
            aria-label="试打区" placeholder="按下键帽，试试手感"
            onInput={sync} onSelect={sync} onBlur={() => setHeld([])}
            onKeyDown={e => highlight(e, true)} onKeyUp={e => highlight(e, false)} />
          {filled && <button className="clear" aria-label="清空" onClick={() => {
            field.current.value = ''; field.current.focus(); sync()
          }}>×</button>}
        </div>

        <Keyboard onType={type} held={held} suggestions={suggestions}
          onChoose={word => type(word + ' ', true)} dark={dark}
          onTheme={() => setDark(!dark)} surface={surface} />

        <div className="surfaces" role="group" aria-label="键帽形状">
          {styles.map(([id, name, path]) =>
            <button type="button" key={id} aria-pressed={id === surface}
              onClick={() => { setSurface(id); field.current.focus({ preventScroll: true }) }}>
              <svg viewBox="0 0 26 18" aria-hidden="true"><path d={path} /></svg>{name}
            </button>)}
        </div>
      </div>
    </main>
  )
}
createRoot(document.getElementById('root')).render(<App />)
