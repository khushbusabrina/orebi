import React from 'react'

function Primarybtn({text, className, onClick }) {
  return (
    <button
      className={`text-[14px] font-bold text-[#FFFFFF] bg-[#2B2B2B] capitalize ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  )
}

export default Primarybtn