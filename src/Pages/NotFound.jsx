import React from 'react'
import { Link } from 'react-router-dom'


export default function NotFound() {
  return (
    <div className="bgimage d-flex justify-content-center py-5 mt-5 text-center align-items-center">
      <div className="container pt-5 mt-2">
        <h1 className="text-warning fa-3x mt-4 pb-3 fa-10x fw-bold">
          404
        </h1>
        <span className="border-bg-orange rounded-5 text-white p-3 pt-4">
          <i className='fa-regular fa-face-frown fs-1 color-orange'></i>
        </span>
        <h2 className='text-white fw-bold mt-5'>عفواً! الصفحة غير موجودة </h2>
        <p className="text-gray m-2 fs-5 mt-3">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>
        <div className="p-4 my-4 d-flex flex-column gap-2 flex-md-row mx-md-5 justify-content-md-center">
          <Link
            className=" text-decoration-none rounded-5 bg-orange text-white text-center mt-2 p-3 px-5 hover"
            to="/home"
          >
            <span className="fa-solid fa-home"></span> الذهاب للرئيسية
          </Link>
          <Link
            className=" text-decoration-none rounded-5 bg-transparent border text-white text-center mt-2 p-3 px-5 hover-btn-hero"
            to="/blog"
          >
            <i className="fa-solid fa-file-invoice  ms-2"></i> تصفح المقالات
          </Link>
        </div>
        <div className="d-flex flex-column justify-content-center border-top pt-4">
          <span className='fw-light text-gray'>قد تجد هذه مفيدة : </span>
          <div className='gap-3 d-flex justify-content-center align-items-baseline'>
            <Link className='color-orange text-decoration-none' to="/blog" >المدونة</Link>
            <span className='text-gray fs-1'>.</span>
            <Link className='color-orange text-decoration-none' to="/us" >من نحن</Link>
            <span className='text-gray fs-1'>.</span>
            <Link className='color-orange text-decoration-none' to="/privacy" >الخصوصية</Link>
          </div>
        </div>

      </div>
    </div>
  )
}
