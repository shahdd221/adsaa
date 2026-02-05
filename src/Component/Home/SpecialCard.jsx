import React from "react";
import { Link } from "react-router-dom";
import formatedDate from "../../formatedDate";


export default function SpecialCard({ item }) {


  return (
    <Link to={`/blog/blogDetails?id=${item.id}`} className="overflow-hidden hover-border-orange text-decoration-none border-gray rounded-4 d-flex flex-column mt-4 flex-md-row ">
      <div className="position-relative col-md-6 overflow-hidden">
        <img
          src={item.image}
          alt="cover"
          className="w-100 rounded-top-4 object-fit-cover rounded-md-right"
        />
        <span className="position-absolute top-0 end-0 bg-orange rounded-5 py-2 px-3 m-2 text-white fa-xs">
          <i className="fa-solid fa-star ms-1"></i>
          مميز
        </span>
      </div>
      <div className="p-4 bg-dark-gray rounded-bottom-4 d-md-flex flex-column rounded-md-left col-md-6">
        <div className="d-flex gap-3 align-items-center mb-3">
          <span className="border-bg-orange rounded-5 py-3 px-2 fa-xs color-orange">
            {item.category}
          </span>
          <span className="text-gray fw-lighter">
            <i className="fa-solid fa-clock ms-2"></i>
            {item.readTime}
          </span>
        </div>
        <h2 className="text-white mb-3">{item.title}</h2>
        <p className="text-gray">{item.excerpt}</p>
        <div className="d-flex justify-content-between align-items-end mt-auto">
          <div className="d-flex align-items-center gap-2">
            <span className="rounded-circle w-25 border border-2 border-bg-gray position-relative ">
              <img
                src={item.author.avatar}
                alt=""
                className="w-100 rounded-circle "
              />
              <i className="fa-solid fa-circle color-orange position-absolute bottom-0 start-0 me-1 mb-1 fa-xs"></i>
            </span>
            <div>
              <p className="text-white m-0">{item.author.name}</p>
              <p className="m-0 text-gray fa-xs py-2">{formatedDate(item.date)}</p>
            </div>
          </div>
          <span className="color-orange mb-2 ">اقرأ المقال <i className="fa-solid fa-arrow-left"></i></span>
        </div>
      </div>
    </Link>
  );
}
