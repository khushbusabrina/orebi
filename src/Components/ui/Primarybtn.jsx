import React from 'react'

function Primarybtn({text, className, onClick, type=""}) {
  return (
    <button
      className={`text-[14px] font-bold text-[#FFFFFF] bg-[#2B2B2B] capitalize ${className}`}
      onClick={onClick} type={type}
    >
      {text}
    </button>
  )
}

export default Primarybtn