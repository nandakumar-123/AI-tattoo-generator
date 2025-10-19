import React, { useState } from 'react'
import { Send } from 'lucide-react'

const IdeaForm = ({onGenerate}) => {

const [val, setVal] = useState("");
const submit = (e) =>{
    e.preventDefault();
     
const idea = val.trim();
if(!idea) return;
onGenerate(idea)
}

  return (
    <div>
      <form onSubmit={submit} className='flex flex-col md:flex-row-gap-3'>
        <input
          type="text" 
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder='minimalist phoenix with geometric wings'
          className='flex-1 border rounded-xl px-4 py-3 outline-none'
        />
       <button
  type="submit"
  className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-2xl font-semibold shadow-sm"
       >
  <Send className='w-4 h-4'/>
  Generate
</button>

      </form>
    </div>
  )
}

export default IdeaForm
