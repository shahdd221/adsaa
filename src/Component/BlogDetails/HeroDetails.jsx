import React from 'react'
import { Link } from 'react-router-dom'
import formatedDate from '../../formatedDate'


export default function HeroDetails({ post }) {
    return (
        <div className='py-5 pb-0 mt-5' Style={`background-image: linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.8)), url(${post.image});
    background-size: cover;
    background-attachment: fixed;
    background-position: center center;`}>
            <div className='container'>
                <div className="position-relative py-2 d-flex align-items-center">
                    <div className='position-absolute top-50 end-0 mx-4 p-2 px-3 rounded-5 d-flex align-items-center border-bg-gray border-0'>
                        <Link to="/"><i className='fa-solid fa-home text-white'></i></Link>
                        <Link to="/blog" className='text-decoration-none text-white fw-light'><i className='fa-solid fa-chevron-left mx-2'></i> المدونة</Link>
                        <span className='color-orange fw-light'><i className='fa-solid fa-chevron-left text-white mx-2'></i>{post.category}</span>
                    </div>
                </div>
                <div className='d-flex flex-column py-5 mt-5 mb-0 me-4 px-md-5 '>
                    <div className="container-md px-md-5 mx-md-5">
                        <div className="d-flex gap-3 align-items-baseline mb-3 ">
                            <Link to="/blog" state={{ categoryName: post.category }} className="text-decoration-none bg-orange rounded-5 py-3 px-2 fa-xs text-white">
                                {post.category}
                            </Link>
                            <span className="text-white fw-lighter ">
                                <i className="fa-solid fa-calendar-week"></i> {formatedDate(post.date)} <span className='text-white fa-2x mx-2'>.</span><i className="fa-solid fa-clock ms-2"></i>
                                {post.readTime}
                            </span>
                        </div>
                        <h3 className="text-white mb-3 text-wrap fs-1">{post.title}</h3>
                        <div className="d-flex p-2 border-bg-gray rounded-4 col-5 col-md-2 gap-2 align-items-center">
                            <span className="rounded-circle w-25 border border-2 border-bg-gray ">
                                <img
                                    src={post.author.avatar}
                                    alt=""
                                    className="w-100 rounded-circle "
                                />
                            </span>
                            <div>
                                <p className='text-white m-0'>{post.author.name}</p>
                                <p className='text-gray m-0 '>{post.author.role}</p>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </div >
    )
}
