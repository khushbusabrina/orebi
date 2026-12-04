import React from 'react'

function Input({name,id,value,placeholder,className,type,onChange}) {
  return (
    <input className={`${className}`} type={type} name={name} placeholder={placeholder} id={id} value={value} onChange={onChange}/>
  )
}

export default Input