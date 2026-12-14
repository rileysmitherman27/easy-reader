import { useEffect, useState } from 'react'
import './App.css'

const PLACEHOLDER = 'easy reader'
const DEFAULT_WPM = 250
const MIN_WPM = 100
const MAX_WPM = 1000
const WPM_STEP = 25
const DEFAULT_PAUSE_MS = 50
const MAX_PAUSE_MS = 500
const PAUSE_STEP_MS = 10
// Period or comma at the end of a word, optionally inside closing quotes or brackets.
const PAUSE_PATTERN = /[.,]["'”’)\]]*$/

function App() {
  const [text, setText] = useState('')
  const [index, setIndex] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [wpm, setWpm] = useState(DEFAULT_WPM)
  const [pauseMs, setPauseMs] = useState(DEFAULT_PAUSE_MS)

  const words = text.split(/\s+/).filter(Boolean)
  const wordCount = words.length
  const currentWord = index === null ? PLACEHOLDER : words[index]
  const extraMs = PAUSE_PATTERN.test(currentWord) ? pauseMs : 0

  useEffect(() => {
    if (!running || index === null) return

    const timer = setTimeout(() => {
      if (index + 1 < wordCount) {
        setIndex(index + 1)
      } else {
        setRunning(false)
      }
    }, 60_000 / wpm + extraMs)

    return () => clearTimeout(timer)
  }, [running, index, wordCount, wpm, extraMs])

  function handleTextChange(value: string) {
    setText(value)
    setIndex(null)
  }

  function handleToggle() {
    if (running) {
      setRunning(false)
      return
    }
    setIndex(0)
    setRunning(true)
  }

  return (
    <>
      <header className="site-header">Easy Reader</header>

      <main className="site-main">
        <div className="word">{currentWord}</div>

        <div className="controls">
          <textarea
            className="passage"
            aria-label="Passage to read"
            placeholder="Paste or type text here"
            rows={5}
            value={text}
            onChange={(event) => handleTextChange(event.target.value)}
            disabled={running}
          />
          <label className="slider">
            <span>Speed: {wpm} words per minute</span>
            <input
              type="range"
              min={MIN_WPM}
              max={MAX_WPM}
              step={WPM_STEP}
              value={wpm}
              onChange={(event) => setWpm(Number(event.target.value))}
            />
          </label>
          <label className="slider">
            <span>Pauses: {pauseMs === 0 ? 'Off' : `${pauseMs} ms`}</span>
            <input
              type="range"
              min={0}
              max={MAX_PAUSE_MS}
              step={PAUSE_STEP_MS}
              value={pauseMs}
              onChange={(event) => setPauseMs(Number(event.target.value))}
            />
          </label>
          <button
            type="button"
            className="toggle"
            onClick={handleToggle}
            disabled={wordCount === 0}
          >
            {running ? 'Stop' : 'Start'}
          </button>
        </div>
      </main>

      <footer className="site-footer">© 2026 Easy Reader</footer>
    </>
  )
}

export default App
