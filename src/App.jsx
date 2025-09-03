import { useState } from "react"
import { BsFillEmojiSmileFill } from "react-icons/bs";

function App() {
  const[value,setValue] = useState()
  return (
    <div className='w-full h-screen bg-amber-300 '>
      <div className="w-full h-full flex justify-center items-center">
        
        <div className="bg-amber-200 flex flex-col">
          <BsFillEmojiSmileFill size={200}  className="m-auto"/>
          <h1 className="text-6xl">{value}</h1>
          <button className=" mt-11 rounded-2xl border-red-900 bg-black text-white px-20 py-5" onClick={()=>{
          setValue("Why are you so beautyfull?")
        }}>Click me!</button>
        </div>
      </div>
      
    </div>
  )
}

export default App