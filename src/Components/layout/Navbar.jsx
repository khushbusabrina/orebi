import React, { useState } from 'react'
import Container from '../common/Container'
import Img from '../ui/Img'
import logo from "../../assets/Logo.png"
import { Link, useLocation } from 'react-router'
import { menuData } from '../../dummyData/menuData'
import { FaBarsStaggered } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { FaCaretDown } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import Input from '../ui/Input'
import { FaSearch } from "react-icons/fa";





function Navbar() {
  const [searchValue, setSearchValue]= useState("")

  const pathname=useLocation()
  return (
    <header>
     <Container>
      <div className='flex justify-between items-center mt-8'>
        <Link to="/">
        <Img src={logo} alt='notfound'/>
        </Link>
       <ul className='flex gap-10 capitalize font-dmSans text-sm ' >
        {
         menuData.map((item,index)=>(
           <li key={index}>
            <Link  to={item.url} className={`${item.url===pathname.pathname ?'text-[#262626] font-bold':'font-normal text-[#767676]'}`}>
                {item.label}
            </Link>
           </li>
         ))
        }

       </ul>
       </div>
       
     </Container>
       <div className='bg-[#F5F5F3] pt-[25px] pb-[25px] mt-[32px]'>
          <Container>
             <div className=' flex justify-between items-center'>
                <div className='flex gap-2 items-center'>
                   <div ><FaBarsStaggered /></div>
                   <span className='font-sm text-normal text-[#262626] font-dmSans'>Shop by Category</span>
                </div>
                <div className='w-[601px] h-[50px] bg-[#FFFFFF] border border-[#000000] flex items-center'>
                  <Input className="h-full w-[90%] outline-0 pl-[21px]" type="search" placeholder="Search Products"  value={searchValue} onChange={(e)=>setSearchValue(e.target.value)}/>
                  <FaSearch className='w-[10%]' />
                </div>
                <div className='flex gap-[41px]'>
                  <div className='flex gap-1 text-[#262626]'>
                    <FaUser />
                    <FaCaretDown />
                  </div>
                  <div>
                    <Link to='/cart'>
                      <FaShoppingCart />
                    </Link>
                  </div>
                </div>
             </div>
          </Container>

       </div>
    </header>
  )
}

export default Navbar