import React from 'react'
import homelogo from '../../assets/homelogo.svg'
import style from './Home.module.css'
export default function Home() {
  return <>
<div className={`${style.BgColor} container-fluid text-center d-flex justify-content-center align-items-center py-5 text-white vh-100`}>
<div className='py-5'>
<img src={homelogo} alt="" />
<h1 className='text-uppercase'>start Framework</h1>
<span className={`${style.home} position-relative `}><i className='fa-solid fa-star text-white '></i></span>
<p className='mt-2'>Graphic Artist - Web Designer - Illustrator</p>

</div>
  </div>

  
  
  </>

  
}
