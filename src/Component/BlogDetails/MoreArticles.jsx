import React from 'react'
import MoreCard from './MoreCard'
import { Link } from 'react-router-dom'

export default function MoreArticles({ posts }) {
    return (
        <div className='py-4 p-3 bg-black'>
            <div className="container d-flex flex-column">
                <div className="border-top d-md-flex justify-content-md-between align-items-md-end">
                    <div className='pt-5 d-flex align-items-center gap-3 mb-2'>
                        <span
                            className="rounded-4 m-1 border-bg-orange color-orange p-2"
                        >
                            <i className="fa-solid fa-images fa-2x "></i>
                        </span>
                        <div>
                            <h4 className='text-white'>مقالات قد تعجبك</h4>
                            <p className='text-gray mb-0'>استكشف المزيد من المحتوى المميز</p>
                        </div>
                    </div>
                    <Link
                        className="hover-translateX text-decoration-none rounded-4 color-orange"
                        to="/blog"
                    >
                        عرض الكل
                        <i className="fa-solid fa-arrow-left-long me-2"></i>
                    </Link>
                </div>
                <div className="d-md-flex gap-2 pb-5">

                    {
                        posts.toSorted(() => 0.5 - Math.random()).slice(0, 3).map(post => <div className="col-md-4 p-2"> <MoreCard post={post} /> </div>)
                    }


                </div>

            </div>
        </div>
    )
}
