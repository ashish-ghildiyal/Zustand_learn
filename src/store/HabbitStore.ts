import { create } from "zustand";
import { devtools } from "zustand/middleware";

export interface Habbit {
    id:string,
    name:string,
    frequency:"daily" | "weekly",
    completedDates: string[], // ISO date strings
    createdAt: string, // ISO date string
}  

interface HabbitState {
    habbits: Habbit[];
    addHabbit?: (name:string, frequency:"daily" | "weekly") => void;
    completeHabbit?: (id:string, date:string) => void;
    removeHabbit?: (id:string) => void;
    resetHabbits?: () => void;
}


export const useHabbitStore = create<HabbitState>()(devtools(
    (set, get) => ({
    habbits: [],
   addHabbit: (name, frequency) => set((state)=>{
    return{
        habbits: [...state.habbits, {
            id: crypto.randomUUID(),
            name,
            frequency,
            completedDates: [],
            createdAt: new Date().toISOString(),
        }]
    }

   }),
   completeHabbit:(id, date) => set((state) => ({
    habbits: state.habbits.map(habbit => 
        habbit.id === id 
        ? {...habbit, completedDates: [...new Set([...habbit.completedDates, date])]} 
        : habbit
        )
   })),
   resetHabbits: () => set({habbits: []}),
   removeHabbit: (id) => set((state) => ({
    habbits: state.habbits.filter(habbit => habbit.id !== id)
   })),


}), { name: "Habbit Store" }
));    