import { useState } from 'react'
import './ActionsMenu.css'

<<<<<<< HEAD
export default function ActionsMenu({ activeKey }) {
  const [isOpen, setIsOpen] = useState(false)
  const isDisabled = !activeKey
=======
export default function ActionsMenu({ onResetPuzzle }) {
  const [isOpen, setIsOpen] = useState(false) // state variable to track whether the dropdown menu is open or closed
>>>>>>> 2a771def72240b3b19a9d9f96487b826a1bfb8b5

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
<<<<<<< HEAD
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Check Square</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Check Word</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Check Puzzle</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reveal Square</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reveal Word</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reveal Puzzle</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reset Puzzle</button>
=======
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
>>>>>>> 2a771def72240b3b19a9d9f96487b826a1bfb8b5
        </div>
      )}
    </div>
  )
}
