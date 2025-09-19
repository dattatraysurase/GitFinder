import React from 'react'

const Appinput = ({ type = "text", placeholder = "i am placeholder", onChange = () => { } }) => {
  return (
    <input type={type} placeholder={placeholder} className=' h-[50px] w-[25vw] text-white  outline-none p-3 border-[2px] border-solid border-white rounded-[3px] font-bold' onChange={(e) => onChange(e.target.value)} />
  )
}

export default Appinput
