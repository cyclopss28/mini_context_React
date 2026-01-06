import React, {use, useContext, useState} from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    const {user} = useContext(UserContext)
    
    if(!user) return <div>Please LogIn</div>
    
    return  <div>Profile: {user.username}</div>
}

export default Profile
