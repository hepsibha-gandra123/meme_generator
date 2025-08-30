import React from "react"
import WindowTracker from "./WindowTracker"
export default function App2(){
    const[show,setShow]=React.useState(true)
    function handleButton(){
        setShow(prev=>!prev)
    }
    return (
        <main className="container">
            <button onClick={handleButton}>
                Toggle WindowTracker
            </button>
            {show && <WindowTracker />}
        </main>
    )
}