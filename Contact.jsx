import React from 'react'
import style from './Contact.module.css'
export default function Contact() {

    
  return <>
  <div className='vh-100'>
  <div className='text-center p-5'>
  <h1 className={`${style.titleColor} text-uppercase `}>contact section</h1>
  <span className='position-relative'><i className={`${style.IconColor} fa-solid fa-star`}></i></span>
  </div>

<div className='container text-center p-5'>
<div className="row g-4 py-3">
  <input className='col-12 rounded-3 border-1 border-top-0 border-start-0 border-end-0' type="text" placeholder='userName'/>
  <input className='col-12 rounded-3 border-1 border-top-0 border-start-0 border-end-0' type="text" placeholder='userAge'/>
  <input className='col-12 rounded-3 border-1 border-top-0 border-start-0 border-end-0' type="text" placeholder='userEmail'/>
  <input className='col-12 rounded-3 border-1 border-top-0 border-start-0 border-end-0' type="text" placeholder='userPassword'/>
  <button className={`${style.buttonColor} col-2 text-capitalize text-white border-0 rounded-3 py-2` }>send message</button>

</div>


</div>
  </div>

  
  </>
  
}
