import {create} from "zustand";

// Flat updates

type State={
    firstName:string,
    lastName:string,
}

type Actions={
    setFirstName:(firstName:State['firstName'])=>void,
    setLastName:(lastName:State['lastName'])=>void,
    reset:()=>void,
}

export const usePersonStore=create<State & Actions>((set)=>({
    firstName: '',
    lastName:'',
    setFirstName:(firstName)=>set(()=>({firstName: firstName})),
    setLastName:(lastName)=>set(()=>({lastName: lastName})),
    reset:()=>set({firstName:'', lastName:''})

}));