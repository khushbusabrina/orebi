import React from 'react'
import Container from '../../Components/common/Container'
import SectionHeading from '../../Components/common/SectionHeading'
import Productcart from '../../Components/common/Productcart'
import { productdata } from '../../dummyData/productdata'

function Specialoffer() {
  return (
    <section className='pb-[106px] pt-[128px]'>
        <Container>
            <SectionHeading text="Special Offers"/>
            <div className='mt-12 grid grid-cols-4 gap-10'>
                {
                     productdata.map((item,index)=>(
                         <Productcart key={index} name={item. name} price={item.price} image={item.image} catagory={item.catagory} isNew={item.isNew} discount={item.discount} />
                        
                     )

                    )

                }
            </div>

        </Container>
    </section>
  )
}

export default Specialoffer