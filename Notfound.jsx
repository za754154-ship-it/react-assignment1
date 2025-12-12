import React from 'react'
import style from './NotFound.module.css'
export default function Notfound() {
  return <>
  
  <div className={`${style.textColor ,style.bgColor} container-fluid text-center d-flex justify-content-center align-items-center  vh-100`}>
    <h1 className='text-capitalize'>not found Page...!</h1>
  </div>
  </>
}
