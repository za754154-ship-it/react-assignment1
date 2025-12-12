import React, { useState } from 'react'
import style from './Portfolio.module.css'
import image1 from '../../assets/imgi_1_poert1.png'
import image2 from '../../assets/imgi_2_port2.png'
import image3 from '../../assets/imgi_3_port3.png'
export default function Portfolio() {
const [SelectedIamge, setSelectedImage] = useState(null)
const imags=[image1,image2,image3,image1,image2,image3]



  return<>
  <div className='text-center p-5'>
  <h1 className={`${style.titleColor} text-uppercase `}>contact section</h1>
  <span className='position-relative'><i className={`${style.iconColor} fa-solid fa-star`}></i></span>
  </div>
  <div className='container p-5'>
    <div className="row g-5">
        {imags.map((img,index)=> <div className='col-md-6 col-lg-4 ' key={index} onClick={()=>setSelectedImage(img)}>
            <div className='rounded-3 position-relative'>
            <img className='w-100  rounded-3' src={img} alt="" />
            <div className={`${style.cardLayer} d-flex justify-content-center align-items-center position-absolute top-0 end-0 start-0 bottom-0 rounded-3`}>
            <i className="fa-solid fa-plus fa-6x text-white"></i>
            </div>
            </div>
        </div>)}   
    </div>
  </div>
  {SelectedIamge && (
        <div className={style.lightboxOverlay} onClick={() => setSelectedImage(null)} >
          <img src={SelectedIamge} alt="" className={style.lightboxImage} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
  
  
  
  </>
  
}
