import React from 'react'
import { Link } from 'react-router'
import { FaAngleRight } from "react-icons/fa6";


function BreadCrumb({label,rootlabel, rooturl}) {
  return (
   <div>
    <h2 className='text-[49px] font-bold font-dmSans text-[#262626] mt-[124px]'>{label}</h2>
    <h6 className='text-[12px] font-normal text-[#6D6D60] font-dmSans flex items-center gap-1 mt-[11px]'><Link to={rooturl}>{rootlabel}</Link><FaAngleRight />{label}</h6>
   </div>
  )
}

export default BreadCrumb