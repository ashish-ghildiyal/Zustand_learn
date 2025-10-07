import React from 'react'
import { useBoundStore, inc, setText } from './store/boundStore.js'

const BoundApp = () => {
    const count = useBoundStore((state) => state.count);
    const text = useBoundStore((state) => state.text);
    // const inc = useBoundStore((state) => state.inc);
    // const setText = useBoundStore((state) => state.setText);
  return (
     <>
      <div> {count} - {text}
      </div>
      <button onClick={inc}>Inc</button>
      <button onClick={() => setText("world")}>Set Text</button>
    </>
  )
}

export default BoundApp