import { useState } from 'react'
import './ActionsMenu.css'

export default function ActionsMenu({ activeKey }) {
  const [isOpen, setIsOpen] = useState(false)
  const isDisabled = !activeKey

  return (
    <div className="actions-menu">
      <button onClick={() => setIsOpen(!isOpen)}>Actions</button>

      {isOpen && (
        <div className="actions-dropdown">
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Check Square</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Check Word</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Check Puzzle</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reveal Square</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reveal Word</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reveal Puzzle</button>
          <button disabled={isDisabled} onClick={() => setIsOpen(false)}>Reset Puzzle</button>
        </div>
      )}
    </div>
  )
}
