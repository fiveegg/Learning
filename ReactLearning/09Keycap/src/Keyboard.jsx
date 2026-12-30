import React, { useState } from 'react'
import './keycap.css'

const letters = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
const symbols = ['1234567890', '-/:;()$&@', '.,?!\'“”']
const more = ['[]{}#%^*+=', '_\\|~<>€£¥', '.,?!\'…·']
const faces = ['😀😄😂🥲😉😊😍🥰😘😋', '😎🤩🥳😴😮😢😡😱🙃', '👍👋👏🙏🔥💙✨']

const paths = {
  Shift: 'M3 13 12 4l9 9h-5v7H8v-7H3Z',
  Backspace: 'M9 4h11a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H9l-7-8 7-8ZM11 9l6 6m0-6-6 6',
  Enter: 'M20 5v8a1 1 0 0 1-1 1H4m5-5-5 5 5 5M14 5h6',
  smile: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9v1m6-1v1M5.8 13.5h12.4c-2 6.5-10.4 6.5-12.4 0Z',
  moon: 'M20.9 14A9.4 9.4 0 0 1 10 3.1 9.4 9.4 0 1 0 20.9 14Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5M4.2 19.8l1.5-1.5M18.3 5.7l1.5-1.5',
}
function Icon({ name }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

// 复用示例见 README。按钮负责点击，里面的 span 负责移动。
export function Keycap({ label, children, down, onPress, kind = 'letter' }) {
  return (
    <button type="button" aria-label={label} onClick={onPress}
      className={'key ' + kind + (down ? ' is-down' : '')}>
      <span className="cap"><span className="legend">{children}</span></span>
    </button>
  )
}

export default function Keyboard({ onType, held, suggestions, onChoose, dark, onTheme, surface }) {
  const [mode, setMode] = useState('letters')
  const [shift, setShift] = useState(false)
  const upper = shift || held.includes('Shift')
  const rows = { letters, symbols, more, faces }[mode]
  const numeric = mode === 'symbols' || mode === 'more'

  function toggleShift() {
    if (numeric) setMode(mode === 'symbols' ? 'more' : 'symbols')
    else if (mode === 'faces') setMode('letters')
    else setShift(!shift)
  }
  function keyFor(char) {
    const value = mode === 'letters' && upper ? char.toUpperCase() : char
    return (
      <Keycap key={char} label={value} kind={mode === 'faces' ? 'emoji' : 'letter'}
        down={held.includes(char)} onPress={() => { onType(value); setShift(false) }}>
        {value}
      </Keycap>
    )
  }
  const erase = <Keycap label="删除" kind="wide" down={held.includes('Backspace')}
    onPress={() => onType('Backspace')}><Icon name="Backspace" /></Keycap>

  return (
    <section className="keyboard" data-surface={surface} aria-label="屏幕键盘"
      onMouseDown={e => e.preventDefault()}>
      <div className="suggestions">
        {suggestions.map((word, i) => <button type="button" key={i} onClick={() => onChoose(word)}>
          {i === 0 ? '“' + word + '”' : word}
        </button>)}
      </div>
      <div className="rows">
        <div className="row">{Array.from(rows[0], keyFor)}</div>
        <div className="row home">{Array.from(rows[1], keyFor)}</div>
        <div className="row">
          <Keycap label={numeric ? '切换符号' : mode === 'faces' ? '字母' : '切换大小写'}
            kind="wide small" down={mode === 'letters' && upper} onPress={toggleShift}>
            {numeric ? (mode === 'symbols' ? '#+=' : '123') : mode === 'faces' ? 'ABC' : <Icon name="Shift" />}
          </Keycap>
          {Array.from(rows[2], keyFor)}
          {erase}
        </div>
        <div className="row bottom">
          <Keycap kind="small" label={mode === 'letters' ? '切换至数字' : '切换至字母'}
            onPress={() => { setMode(mode === 'letters' ? 'symbols' : 'letters'); setShift(false) }}>
            {mode === 'letters' ? '123' : 'ABC'}
          </Keycap>
          <Keycap label="空格" down={held.includes(' ')} onPress={() => onType(' ')} />
          <Keycap label="换行" kind="return" down={held.includes('Enter')} onPress={() => onType('Enter')}>
            <Icon name="Enter" />
          </Keycap>
        </div>
      </div>
      <div className="utilities">
        <button type="button" aria-label="表情" aria-pressed={mode === 'faces'}
          onClick={() => { setMode(mode === 'faces' ? 'letters' : 'faces'); setShift(false) }}>
          <Icon name="smile" />
        </button>
        <button type="button" aria-label={dark ? '切换到浅色' : '切换到深色'} onClick={onTheme}>
          <Icon name={dark ? 'sun' : 'moon'} />
        </button>
      </div>
    </section>
  )
}
