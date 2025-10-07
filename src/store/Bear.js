import { create } from "zustand";
import { persist, devtools } from "zustand/middleware";

export const useBearStore = create(
    devtools(persist((set)=>({
    bears :0,
    increasePopulation:()=>set((state)=>({bears: state.bears + 1})),
    RemoveAllBears:()=>set({bears:0}),
    updateBears:(newBears)=>set({bears:newBears})
}),
{ 
    name: "bear-storage",
    partialize: (state) => ({ bears: state.bears }), // only persist the bears count
}

),
{ name: "bear-store" }
))