import React from 'react'

function Secondarybtn({className,onClick,text}) {
  return (
  <button
      className={`text-[14px] capitalize font-bold text-[#262626] bg-[#ffffff] border border-[#262626] px-[80px] py-[16px] ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  )
}

export default Secondarybtn