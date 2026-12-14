import React from 'react'
import Container from '../common/Container'
import BreadCrumb from '../common/BreadCrumb'
import { Link, Outlet, useLocation } from 'react-router'
const accountData=[
  {
    id:1,
    label:"Dashboard",
    url:"/dashboard"
  },
  {
    id:2,
    label:"Others",
    url:"/others"
  },
  
  {
    id:3,
    label:"Donwloads",
    url:"/downloads"
  },
  
  {
    id:4,
     label:"Addresses",
    url:"/address"
  },
  {
    id:5,
    label:"Account details",
    url:"/accountdetails"
  },
  
  
]
const Myaccountlayouts = () => {
    const pathname=useLocation()
  return (
<section className='pb-[140px]'>
    <Container>
      <BreadCrumb label="My Account" rooturl="/" rootlabel="Home"/>
      <div className='grid grid-cols-[234px_auto] gap-[40px] mt-[127px]'>
        <div className="" >
          <ul>
            {
              accountData.map((item,index)=>(
                   <li className={`border-b border-b-[#D8D8D8] py-5  text-base  font-dmSans capitalize hover:text-[#262626] ${item.url===pathname.pathname ? 
                   `text-[#262626] font-bold `:`font-normal text-[#767676]`}`}>
                    <Link to={item.url}>{item.label}</Link>
                  </li>
              ))
            }
                   <li className='border-b border-b-[#D8D8D8] py-5 font-normal text-base text-[#767676] font-dmSans capitalize hover:text-[#262626]'>
                    <button>Logout</button>
                   </li>
          </ul>
        </div>
           <div className='' >
             <Outlet/>
           </div>

      </div>

    </Container>
</section>
  )
}

export default Myaccountlayouts