import React from "react";
import { Link } from "react-router-dom";

export default function Categories({ category }) {



  return (
    <div className="py-5 px-3 bg-dark-gray ">
      <div className="container text-center pt-5">
        <span className="border-bg-orange rounded-5 py-2 px-3 color-orange">
          التصنيفات
        </span>
        <div className="mb-2">
          <h1 className="mt-4 text-white fa-2x">استكشف حسب الموضوع</h1>
          <p className="text-gray fs-6 pb-3">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>
        </div>
        <div className="row g-3">
          {category.map((item, index) => (
            <div className="col-6 col-md-3 ">
              <Link state={{ categoryName: item.name }} className=" text-decoration-none " to="/blog">
                <div className="hover-bg-orange rounded-4 border-bg-gray p-4 text-end">
                  <i
                    className={`fa-solid fa-${item.icon} color-orange rounded-3 d-flex justify-content-center py-3 px-4 border-bg-orange`}
                  ></i>
                  <p className="fs-5 text-white mt-2 mb-0">{item.name}</p>
                  <p className="text-gray fa-x m-0 fw-light">
                    {item.count} مقالة
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
