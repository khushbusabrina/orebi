import React from 'react'
import Container from '../../Components/common/Container'
import BreadCrumb from '../../Components/common/BreadCrumb'
import Paragraph from '../../Components/ui/Paragraph'
import { Link } from 'react-router'
import SectionHeading from '../../Components/common/SectionHeading'
function Checkoutindex() {
  return (
    <section>
      <Container>
        <BreadCrumb label="Checkout" rooturl="/" rootlabel="Home"/>
         <div className='flex items-center gap-1 mt-[147px] mb-[119px]'>
            <Paragraph text="Have a coupon?" />
          <Link to="/" className='font-dmSans text-[000000]'>Click here to enter your code</Link>
         </div>
         <SectionHeading text="Billing Details"/>
      </Container>
    </section>
  )
}

export default Checkoutindex