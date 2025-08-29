import React from "react"
export default function App1(){
    const[starWarsData,setStarWarsData]=React.useState(2)
    const[count,setCount]=React.useState(0)
    console.log("Rendered!")
    React.useEffect(()=>{
        console.log("Effect ran!")
        fetch(`https://swapi.py4e.com/api/people/${count}`)
        .then((res)=>res.json())
        .then((data)=>{
            console.log("Fetched Data!",data);
            setStarWarsData(data);
        });
    },[count]);
    return(
        <div>
            <h2 className="header"> 
                The count is {count}
            </h2>
            <button onClick={()=>setCount(prevCount=>prevCount+1)} className="button">Get next Character</button>
            <pre>{JSON.stringify(starWarsData,null,2)}</pre>
        </div>
    )
}