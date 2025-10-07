import React, { useEffect } from 'react'
import { useUserStore } from './store/userStore'

const UserApp = () => {
    const {users,fetchUsers, loading, addUser, deleteUser, updateUser,
         selectedUser, setSelectedUser} = useUserStore();
    const [newUser, setNewUser] = React.useState({name:"", email:""})

    const handleChange=(e)=>{
        setNewUser({
            ...newUser,
            [e.target.name]:e.target.value
        })
    }

    useEffect(()=>{

        fetchUsers();
    },[fetchUsers])

      useEffect(()=>{
        if(selectedUser){
            setNewUser({
                name:selectedUser.name,
                email:selectedUser.email
            })
        }else{
            setNewUser({name:"", email:""})
        }
        
    },[selectedUser])

    if(loading) return <h2>Loading...</h2>
    if(users?.length===0) return <h2>No Users Found</h2>
    console.log(users);
  return (
    <>
     <div>
        <input
          placeholder="Name"
          value={newUser.name}
          name='name'
          onChange={handleChange}
        />
        <input
          placeholder="Email"
          value={newUser.email}
            name='email'
          onChange={handleChange}
        />
        {selectedUser ? (
          <button
            onClick={() => {
              updateUser(selectedUser.id, newUser);
              setSelectedUser(null);
              setNewUser({name:"", email:""})
            }}
          >
            Update
          </button>
        ) : (
         <button onClick={() => addUser(newUser)}>Add</button>
        )}
        
      </div>
      <div>
        {users.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
            <button onClick={()=>setSelectedUser(user)}>edit</button>
          </div>
        ))}
      </div>
    </>
  )
}

export default UserApp