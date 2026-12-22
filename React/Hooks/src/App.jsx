import { useState } from "react"


const App=()=> {
 
 const [text,setText]=useState("");
 function taketext(e){
  setText(e.target.value);
 }
  return (
    <>
      <div>App</div>
      <input type="text" id="Selecttext" name="Selecttext" className="border" onChange={taketext} />
      <p>{text}</p>
    </>
  )
}

export default App
