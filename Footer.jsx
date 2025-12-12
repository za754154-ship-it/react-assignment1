import React from 'react'
import style from './Footer.module.css'
export default function Footer() {
  return <>
  <div className={`${style.bgColor} container-fluid pt-5 position-fexd bottom-0 `}>
<div className="row ">
<div className="col-md-4 py-5  text-center text-white">
    <h3 className='text-uppercase'>location</h3>
    <p>2215 John Daniel Drive</p>
<p className='mt-4'>Clark, MO 65243</p>
</div>
<div className="col-md-4 py-5  text-center text-white d-flex flex-column justify-content-center align-items-center">
    <h3 className='text-uppercase'>AROUND THE WEB</h3>
<div className='icons d-flex'>
<div className={`${style.iconBorder} rounded-circle d-flex justify-content-center align-items-center ms-2`}>
<i className="fa-brands fa-facebook"></i>
</div>
<div className={`${style.iconBorder} rounded-circle d-flex justify-content-center align-items-center ms-2`}>
<i class="fa-brands fa-twitter"></i>
</div>
<div className={`${style.iconBorder} rounded-circle d-flex justify-content-center align-items-center ms-2`}>
<i class="fa-brands fa-linkedin-in"></i>
</div>
<div className={`${style.iconBorder} rounded-circle d-flex justify-content-center align-items-center ms-2`}>
<i class="fa-solid fa-globe"></i>
</div>
</div>
</div>
<div className="col-md-4 py-5 text-center text-white">
    <h3 className='text-uppercase'>ABOUT FREELANCER</h3>
    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
</div>
<div className={`${style.secBgColor} text-white text-center container-fluid p-3`}>
    <p>Copyright © Your Website 2021</p>
</div>
</div>

  </div>
  
  </>
 
}
