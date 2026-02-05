import React from 'react'
import { Link } from 'react-router-dom'
import formatedDate from '../../formatedDate'


export default function Details({ sections, post, intro }) {
    return (
        <div className="bg-black py-4">
            <div className='d-md-flex container-md flex-md-row-reverse'>
                <div className="bg-black py-5 col-md-3 pt-md-3 ">
                    <div className="container position-sticky sticky-top-100">
                        <div className='border-bg-gray p-4 rounded-4 mb-3'>
                            <div className=' d-flex align-items-center gap-2 mb-4'>
                                <span
                                    className="rounded-3 m-1 border-bg-orange color-orange p-2"
                                >
                                    <i className="fa-solid fa-list "></i>
                                </span>
                                <span className='text-white h5'>محتويات المقال</span>
                            </div>
                            {sections.map((section, index) => <div key={index} className='hover-bg-dark-orange d-flex align-items-center gap-2 mt-3 px-2'>
                                <span
                                    className="rounded-3 m-1 border-bg-gray px-2 text-gray"
                                >
                                    {index + 1}
                                </span>
                                <span className='text-gray fw-light'>{section.head}</span>
                            </div>)}
                        </div>
                        <div className='border-bg-gray p-3 rounded-4 mb-3 d-flex justify-content-between '>
                            <div className="col-6 p-2">
                                <div className='w-100 h-100 rounded-4 bg-black p-3  d-flex flex-column justify-content-center text-center'>
                                    <span><i className="fa-solid fa-clock color-orange"></i></span>
                                    <span className='text-white'>{post.readTime}</span>
                                    <span className='text-gray fw-light'>وقت القراءة</span>
                                </div>
                            </div>
                            <div className="col-6 p-2 ">
                                <div className='w-100 h-100 rounded-4 bg-black p-3  d-flex flex-column justify-content-center text-center'>
                                    <span><i className="fa-solid fa-calendar color-orange"></i></span>
                                    <span className='text-white'>{formatedDate(post.date)}</span>
                                    <span className='text-gray fw-light'>تاريخ النشر</span>
                                </div>
                            </div>
                        </div>
                        <div className="d-flex flex-column justify-content-center align-items-center text-center border-bg-orange p-3 py-4 rounded-4 gap-2">
                            <span className="bg-orange rounded-4 ">
                                <i className='fa-solid fa-envelope fa-x text-white m-3'></i>
                            </span>
                            <p className='text-white mb-0'>لا تفوٌت جديدنا</p>
                            <p className='text-gray fa-xs p-2'>اشترك للحصول علي أحدث المقالات</p>
                            <Link
                                className="hover-bg-dark-orange text-decoration-none w-100 rounded-4 bg-orange text-white text-center p-3 px-5"
                                to="/blog"
                            >تصفح المزيد</Link>
                        </div>
                    </div>

                </div>
                <div className='bg-black py-2 col-md-9'>
                    <div className="container">
                        <div className='border-bg-orange my-2 p-4 text-white rounded-4 fst-italic'>"{post.excerpt}"</div>
                        <div className='m-2'>
                            <p className='my-4 p-3 text-gray'>{intro}</p>
                            {
                                sections.map((section, index) =>
                                    <div className='p-3 pe-2'>
                                        <div className='d-flex align-items-center gap-2 mb-2'>
                                            <span
                                                className="rounded-3 m-1 border-bg-orange color-orange p-2"
                                            >
                                                <i className="fa-solid fa-camera "></i>
                                            </span>
                                            <h3 className='text-white'>{section.head}</h3>
                                        </div>
                                        <div className="text-gray">{section.body}</div>
                                    </div>
                                )
                            }
                            <div className='border-bg-gray p-3 mt-5 rounded-4 mb-3  d-flex justify-content-between flex-column '>
                                <div className='d-flex align-items-baseline gap-2 mb-2'>
                                    <span
                                        className="rounded-3 m-1 border-bg-orange color-orange p-2"
                                    >
                                        <i className="fa-solid fa-tags "></i>
                                    </span>
                                    <span className='text-white h6'>الوسوم</span>
                                </div>
                                <div className='d-flex gap-2'>
                                    {
                                        post.tags.map(tag =>
                                            <button className='hover-border-orange border-1 border-bg-gray p-2 px-3 rounded-5 text-gray fw-light'>#{tag}</button>
                                        )
                                    }
                                </div>


                            </div>
                            <div className='border-bg-gray p-3  rounded-4 mb-3  d-flex justify-content-between flex-column '>
                                <div className='d-flex justify-content-between'>
                                    <div className='d-flex align-items-baseline gap-2'>
                                        <span
                                            className="rounded-3 m-1 border-bg-orange color-orange p-2"
                                        >
                                            <i className="fa-solid fa-share-nodes "></i>
                                        </span>
                                        <span className='text-white h6'>شارك المقال</span>
                                    </div>
                                    <div className="d-flex">
                                        <button
                                            className="rounded-3 m-1 border-bg-gray text-gray p-2 hover-bg-orange"
                                        >
                                            <i className="fa-brands fa-x-twitter "></i>
                                        </button>
                                        <button
                                            className="rounded-3 m-1 border-bg-gray text-gray p-2 hover-bg-orange"
                                        >
                                            <i className="fa-brands fa-linkedin "></i>
                                        </button>
                                        <button
                                            className="rounded-3 m-1 border-bg-gray text-gray p-2 hover-bg-orange"
                                        >
                                            <i className="fa-brands fa-whatsapp "></i>
                                        </button>
                                        <button
                                            className="rounded-3 m-1 border-bg-gray text-gray p-2 hover-bg-orange"
                                        >
                                            <i className="fa-solid fa-link "></i>
                                        </button>
                                    </div>
                                </div>



                            </div>
                            <div className="d-flex flex-column flex-md-row justify-content-center justify-content-md-start text-md-end align-items-center text-center border-bg-gray py-4 px-2 px-md-5 w-100 rounded-4 gap-1 gap-md-4 col-md-8">
                                <div className="bg-orange rounded-4 mb-2 ">
                                    <img src={`${post.author.avatar}`} alt="" className='w-100 rounded-4 p-1' />
                                </div>
                                <div>
                                    <span className='color-orange'>كاتب المقال</span>
                                    <h4 className='text-white m-0'>{post.author.name}</h4>
                                    <span className=" mb-2 text-gray fw-light ">{post.author.role}</span>
                                    <p className='m-0 text-gray'>مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
