import React from 'react'

export default function Subscribe({ data }) {
    return (
        <div className="bg-dark-gray py-5 px-3">
            <div className="container py-5 d-flex justify-content-center">
                <div className="d-flex flex-column justify-content-center align-items-center text-center border-bg-gray py-5 px-4 rounded-4 gap-2 col-md-8">
                    <span className="bg-orange rounded-4 mb-3">
                        <i className='fa-solid fa-envelope fa-2x text-white m-3'></i>
                    </span>
                    <h1 className='text-white'>اشترك في <span className='text-warning'>نشرتنا الإخبارية</span></h1>
                    <p className='text-gray'>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
                    <form className='row w-100 g-2 gap-md-3 justify-content-md-center px-md-5'>
                        <input type="email" placeholder='أدخل بريدك الإلكتروني' className='rounded-4 p-3 bg-black border-gray col-md-7' />
                        <button type='submit' className='hover-bg-dark-orange rounded-4 py-3 bg-orange text-white border-0 col-md-3'>اشترك الأن</button>
                    </form>
                    <div className="d-flex justify-content-around mt-4 flex-wrap">
                        <div className='d-flex align-items-center avatars'>
                            <img src={data[0].author.avatar} alt="" className='rounded-circle' />
                            <img src={data[1].author.avatar} alt="" className='rounded-circle' />
                            <img src={data[2].author.avatar} alt="" className='rounded-circle' />
                        </div>
                        <span className='mx-3 text-gray fw-light'>انضم ل <span className='text-white'>+10,000</span> مصور</span>
                        <span className='mx-3 text-gray fw-light'>بدون إزعاج</span>
                        <span className='mx-3 text-gray fw-light'>إلغاء الاشتراك في أي وقت</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
