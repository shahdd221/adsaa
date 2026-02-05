import React from "react";
import { Link } from "react-router-dom";
import SpecialCard from "./SpecialCard";


export default function SectionSpecial({ data, formated }) {

  return (
    <>
      <div className="py-5 px-3 bg-black">
        <div className="container">
          <span className="border-bg-orange rounded-5 py-2 px-3 color-orange m-3">
            مميز
          </span>
          <div className="m-3 d-md-flex justify-content-md-between align-items-lg-baseline">
            <div>
              <h1 className="mt-4 text-white fa-2x">مقالات مختارة</h1>
              <p className="text-gray fs-6 pb-3">محتوي منتقى لبدء رحلة تعلمك</p>
            </div>
            <Link
              className="text-decoration-none rounded-4 bg-orange text-white text-center p-2 mt-2 hover"
              to="/blog"
            >
              عرض الكل <i className="fa-solid fa-angle-left"></i>
            </Link>
          </div>
          {
            data.slice(0, 3).map((item) =>
              <SpecialCard item={item} formated={formated} />
            )
          }

        </div>
      </div>
    </>
  );
}
