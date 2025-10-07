import React, { useEffect } from 'react'
import { useHabbitStore } from './store/HabbitStore'

const HabbitApp = () => {
   const [name, setName] = React.useState("")
   const [freq, setFreq] = React.useState("daily")
   const {habbits, addHabbit, removeHabbit, completeHabbit} = useHabbitStore();

   const today = new Date().toISOString().split('T')[0];
   console.log(today);

   console.log(habbits);
    const onSubmit=(e)=>{
        e.preventDefault();
        addHabbit(name, freq)
        setName("")
    }
   
  return (
    <>
    <div>
        HabbitApp
        <form onSubmit={onSubmit}>
        <div>
            <input type="text" placeholder='Enter Habbit' 
            value={name}
            onChange={(e)=>setName(e.target.value)}/>
        </div>
        <div>    
            <select name="freq" id="freq"
            value={freq}
            onChange={(e)=>setFreq(e.target.value)}
            >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
            </select>
        </div>
        <button type='submit'>add habbit</button>
        </form>
    </div>
    {habbits.map((habbit, index)=>(
        <div key={index}>
            <h3>{habbit.name}</h3>
            <p>{habbit.frequency}</p>
            <button onClick={()=>completeHabbit(habbit.id, today)}>{habbit.completedDates.includes(today) ? "Completed" : "Not Completed"}</button>
            <button onClick={()=>removeHabbit(habbit.id)}>Delete</button>
        </div>
    ))}
    </>

  )
}

export default HabbitApp