import React from 'react'
import { useBearStore } from './store/Bear'

const BearApp = () => {
    const bears = useBearStore((state)=>state.bears)
    console.log(bears)
    const increasePopulation = useBearStore((state)=>state.increasePopulation)
    const RemoveAllBears = useBearStore((state)=>state.RemoveAllBears)
    const updateBears = useBearStore((state)=>state.updateBears)
  return (
    <>
    <div>BearApp {bears}</div>
    <button onClick={increasePopulation}>Add Bear</button>
    <button onClick={RemoveAllBears}>Remove All Bears</button>
    <button onClick={()=>updateBears(10)}>Update Bears to 10</button>
    </>
  )
}

export default BearApp