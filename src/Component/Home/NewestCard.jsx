import React from 'react'
import { Link } from 'react-router-dom'
import formatedDate from '../../formatedDate'

export default function NewestCard({ gORL, item }) {
  return (
    <Link to={`/blog/blogDetails?id=${item.id}`} className={`overflow-hidden hover-border-orange h-100 text-decoration-none border-gray rounded-4 d-flex flex-column mt-4 ${gORL == "l" ? "flex-md-row" : ""}`}>
      <div className="position-relative ">
        <img
          src={item.image}
          alt="cover"
          className={` w-100 rounded-top-4 object-fit-cover ${gORL == "l" ? "rounded-md-right h-100" : ""}`}
        />
        <span className={`${gORL == "l" ? "d-none" : "position-absolute top-0 end-0 bg-black rounded-5 p-3  m-2 text-white fa-xs"}`}>
          {item.category}
        </span>
      </div>
      <div className={`h-100 p-4 bg-dark-gray rounded-bottom-4 d-md-flex flex-column ${gORL == "l" ? "rounded-md-left col-md-9" : ""}`}>
        <div className="d-flex gap-3 align-items-center mb-3 ">
          <span className={`${gORL == "g" ? "d-none" : "border-bg-orange rounded-5 py-3 px-2 fa-xs color-orange"}`}>
            {item.category}
          </span>
          <span className="text-gray fw-lighter">
            <i className="fa-solid fa-clock ms-2"></i>
            {item.readTime} . <i className={`${gORL == "l" ? "fa-solid fa-calendar-week" : "d-none"}`}></i> {formatedDate(item.date)}
          </span>
        </div>
        <h3 className="text-white mb-3">{item.title}</h3>
        <p className="text-gray">{item.excerpt}</p>
        <div className={`d-flex justify-content-between align-items-end mt-auto  ${gORL == "l" ? "border-0" : "border-top"} `}>
          <div className="d-flex align-items-center gap-2 pt-3">
            <span className="rounded-circle w-25 border border-2 border-bg-gray">
              <img
                src={item.author.avatar}
                alt=""
                className="w-100 rounded-circle "
              />
            </span>
            <div>
              <p className="text-white m-0">{item.author.name}</p>
              <p className="m-0 text-gray fa-xs py-2">{item.author.role}</p>
            </div>
          </div>
          {
            gORL == "l" ? <span className="color-orange mb-2 d-md-flex d-none align-items-md-baseline p-md-3">اقرأ المقال <i className="fa-solid fa-arrow-left me-2"></i></span>
              :
              <span className='color-orange mb-2 border-bg-orange rounded-5 p-1'><i className="fa-solid fa-angle-left m-1"></i></span>
          }


        </div>
      </div>
    </Link>
  )
}
