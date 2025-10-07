import React from 'react'
import { usePersonStore } from './store/Person'

const Person = () => {
    const firstName = usePersonStore((state)=>state.firstName)
    const lastName = usePersonStore((state)=>state.lastName)
    const setFirstName = usePersonStore((state)=>state.setFirstName)
    const setLastName = usePersonStore((state)=>state.setLastName)
    const reset = usePersonStore((state)=>state.reset)
  return (
    <div>
        <label>
            First Name: 
            <input type="text" value={firstName} 
            onChange={(e)=>setFirstName(e.target.value)} />
        </label>
        <p>
        Hello, <strong>{firstName}!</strong>
      </p>
      <label>
            Last Name: 
            <input type="text" value={lastName} 
            onChange={(e)=>setLastName(e.target.value)} />
        </label>
        <p>
        Hello, <strong>{lastName}!</strong>
      </p>
      <button onClick={()=>reset()}>Reset</button>
    </div>
  )
}

export default Person