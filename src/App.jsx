import React, { useContext, useEffect, useState } from 'react';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './Pages/Login.jsx';
import Post from './shared/PostContext.jsx';
import CreatePage from './Pages/Create.jsx';
import { AuthContext } from './shared/FirebaseContext.jsx';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/config.js';
import Signup from './Pages/Signup.jsx';
import Viewpost from './Pages/Viewpost.jsx';


const App = () => {
    const {user,setUser}=useContext(AuthContext);
useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
            console.log("Auth State Changed", currentUser);
            setUser(currentUser);
        })

        return ()=>unsubscribe();
},[setUser])

  return (
    <>      
    <Post>
        <Router>
            <Routes>
                <Route path="/" element={<Home/>}/>

                <Route path="/signup" element={<Signup/>}/>

                <Route path="/login" element={<Login/>}/>

                <Route path="/create" element={<CreatePage/>}/>

                <Route path="/view" element={<Viewpost/>}/>
                
            </Routes>
        </Router>
    </Post>
      
    </>
  )
}

export default App
