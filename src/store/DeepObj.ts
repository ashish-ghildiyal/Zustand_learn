import { create } from "zustand";
import { immer } from 'zustand/middleware/immer'
type State = {
    deep:{
        nested: {
            obj:{
                count: number
            }
        }

    }
}
type Actions={
    normalInc:()=>void,
    immerInc:()=>void,
}
    export const useDeepObjStore = create<State & Actions>()(
    immer((set) => ({
        deep: {
            nested: {
                obj: {
                    count: 0
                }
            }
        },
        // Deep updates
        normalInc:()=>set((state)=>({
            deep:{
                ...state.deep,
                nested:{
                    ...state.deep.nested,
                    obj:{
                        ...state.deep.nested.obj,
                        count: state.deep.nested.obj.count+1
                    }
                }

            }
        })),

        immerInc:()=>set((state)=>{
            state.deep.nested.obj.count+=1
        })
    }))
);