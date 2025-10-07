import { useMealStore } from './store/Meal'
//useShallow is a React Hook that lets you optimize re-renders.
import {  useShallow } from 'zustand/shallow'

const MealApp = () => {
    const names = useMealStore(useShallow((state)=>Object.values(state)))
    console.log(names)
  return (
    <>
    <div>
        {names.map((name,index)=>(
            <div key={index}> {name} </div>
        ))}
    </div>
    </>

  )
}

export default MealApp