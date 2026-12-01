import { useState } from 'react'
import './ActionsMenu.css'

export default function ActionsMenu({ onResetPuzzle }) {
  const [isOpen, setIsOpen] = useState(false) // state variable to track whether the dropdown menu is open or closed

  return (
    // toggle dropdown menu open or closed
    <div className="actions-menu">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        Actions
      </button>

      {isOpen && (
        <div className="actions-dropdown">
          <button type="button" disabled>
            Check Square
          </button>
          <button type="button" disabled>
            Check Word
          </button>
          <button type="button" disabled>
            Check Puzzle
          </button>
          <button type="button" disabled>
            Reveal Square
          </button>
          <button type="button" disabled>
            Reveal Word
          </button>
          <button type="button" disabled>
            Reveal Puzzle
          </button>
          <button
            onClick={() => {
              if (
                window.confirm('Are you sure you want to reset the puzzle?')
              ) {
                // reset puzzle here
                onResetPuzzle()
                setIsOpen(false)
              }
            }}
          >
            Reset Puzzle
          </button>
        </div>
      )}
    </div>
  )
}
