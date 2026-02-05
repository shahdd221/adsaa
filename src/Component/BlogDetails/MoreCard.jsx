import React from 'react'
import { Link } from 'react-router-dom'


export default function MoreCard({ post }) {
    return (


        <Link to={`/blog/blogDetails?id=${post.id}`} className="hover-border-orange h-100 text-decoration-none border-gray rounded-4 d-flex flex-column mt-4">
            <div className="position-relative">
                <img
                    src={post.image}
                    alt=""
                    className="w-100 rounded-top-4 object-fit-cover "
                />
                <span className="position-absolute top-0 end-0 bg-orange rounded-5 p-3  m-2 text-white fa-xs">
                    {post.category}
                </span>
            </div>
            <div className="p-4 bg-dark-gray rounded-bottom-4 d-md-flex flex-column h-100 ">
                <h5 className="text-white mb-1 h6">{post.title}</h5>
                <div className="d-flex justify-content-between align-items-end">
                    <div className="d-flex align-items-center gap-2 pt-3">
                        <span className="rounded-circle w-25 border border-2 border-bg-gray">
                            <img
                                src={post.author.avatar}
                                alt=""
                                className="w-100 rounded-circle "
                            />
                        </span>
                        <p className="text-gray fw-light m-0">{post.author.name}</p>
                    </div>
                    <p className="text-gray fw-light m-0">{post.readTime}</p>


                </div>
            </div>
        </Link>


    )
}
