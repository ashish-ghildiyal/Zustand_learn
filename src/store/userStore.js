import { create } from "zustand";

export const useUserStore = create((set, get) => ({ 
    users:[],
    loading:false,
    error:null,
    selectedUser:null,

    // Fetch Users
    fetchUsers:async()=>{
        set({loading:true})
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();
            set({users:data, loading:false})
            
        } catch (error) {
            set({error:error.message, loading:false})
            
        }
    },

    // add user
    addUser: async(newUser)=>{
        set({loading:true})
        try {
            const res = await fetch("https://jsonplaceholder.typicode.com/users",{
                method:"POST",
                body:JSON.stringify(newUser),
                headers:{
                    "Content-type":"application/json; charset=UTF-8"
                }
            });
            const data = await res.json();
            set({
                users:[...get().users, data], 
                loading:false
            })
            
        } catch (error) {
            set({error:error.message, loading:false})
            
        }
    },

    setSelectedUser:(user)=>set({selectedUser:user}),

    // update user
    updateUser: async(id, updatedInfo)=>{
        set({loading:true})
        try {
            const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
                method:"PUT",
                body:JSON.stringify(updatedInfo),
                headers:{
                    "Content-type":"application/json; charset=UTF-8"
                }
            });
            const data = await res.json();
            set({
                users:get().users.map(user=>user.id===id ? data : user), 
                loading:false,
                selectedUser:null
            })
            
        } catch (error) {
            set({error:error.message, loading:false})
            
        }
    },



    // delete user
    deleteUser: async(id)=>{
        set({loading:true})
        try {
             await fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{
                method:"DELETE"
            });
            set({
                users:get().users.filter(user=>user.id!==id), 
                loading:false
            })
            
        } catch (error) {
            set({error:error.message, loading:false})
            
        }
    }   

}))