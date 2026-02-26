import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client"


function App(){


    const [data,setData] = useState([])
    const [profile, setProfile] = useState("")
    let random = Math.floor(Math.random()*100000+1)
    async function f(arg){
       await fetch(`https://api.github.com/users?since=${random}&per_page=${arg}`).then((user)=>user.json()).then((user)=>{setData(user)}).catch((error)=>{console.log(error)})
    }

    useEffect(()=>{
    f(10)
    },[])
    



return(
<>
    <div id="header">
        <h1>Github Profile Viewer</h1>
    </div>

    <div id="body">

        <div id="boxes">
            <input type="text" id="search" placeholder="How many Profiles..." value={profile} onChange={(e)=>{setProfile(e.target.value)}}></input>
            <button id="viewbtn" onClick={()=>{f(Number(profile))}}>Click</button>
        </div>

        <div id="card">

    {data.map((values)=>{
        return(
        <div id="profilebox" key={values.id}>
        <img id="proimg" src={values.avatar_url}></img>
        <h1 id="name">{values.login}</h1>
        <a id="profile" href="values.html_url" target="_blank">Profile</a>
    </div>
    )})}

</div>
</div>
    
</>
)}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App />)