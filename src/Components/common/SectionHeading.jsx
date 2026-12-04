import React from 'react'

function SectionHeading({text,className}) {
  return (
<h3 className={`text-[39px] font-bold text-[#262626] font-dmSans ${className}`}>{text}</h3>
  )
}

export default SectionHeading