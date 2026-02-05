import React from "react";
import { Link } from "react-router-dom";
import NewestCard from "./NewestCard";

export default function Newest({ data }) {
  return (
    <div className="py-5 px-3 bg-black">
      <div className="container">
        <span className="border-bg-orange rounded-5 py-2 px-3 color-orange m-3">
          الأحدث
        </span>
        <div className="m-3 d-md-flex justify-content-md-between align-items-lg-baseline">
          <div>
            <h1 className="mt-4 text-white fa-2x">أحدث المقالات</h1>
            <p className="text-gray fs-6">محتوى جديد طازج من المطبعة</p>
          </div>
          <Link
            className="hover-translateX text-decoration-none rounded-4 color-orange"
            to="/blog"
          >
            عرض جميع المقالات
            <i className="fa-solid fa-arrow-left-long me-2"></i>
          </Link>
        </div>
        <div className="d-md-flex flex-md-row flex-md-wrap">

          {data.slice(3, 6).map((item) => (
            <div className="col-lg-4 col-md-6">
              <div className="p-md-3 h-100 ">
                <NewestCard item={item} />
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
