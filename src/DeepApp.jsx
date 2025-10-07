import React from 'react'
import { useDeepObjStore } from './store/DeepObj'

const DeepApp = () => {
    const deepObj = useDeepObjStore((state)=>state.deep);
    const normalInc = useDeepObjStore((state)=>state.normalInc);
    const immerInc = useDeepObjStore((state)=>state.immerInc);
  return (
    <>
         <div>DeepApp {deepObj.nested.obj.count}</div>
        <button onClick={()=>normalInc()}>Normal Inc</button>
        <button onClick={()=>immerInc()}>Immer Inc</button>
    </>
  )
}

export default DeepApp