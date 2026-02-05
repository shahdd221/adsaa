import React from "react";
import { Link } from "react-router-dom";
import { siteInfo } from "/posts.json";
import { categories } from "/posts.json";


export default function Footer() {
  const data = siteInfo;
  const category = categories;

  return (

    <div className="border-top bg-black py-5 pb-2">
      <div class="container p-4 ">
        <div class="d-flex flex-column flex-md-row flex-md-wrap">
          <div class="col-lg-3 col-md-6 mb-md-3">
            <div class="fw-bold mb-4 text-white fs-5">
              <span className="py-3 px-4 bg-orange rounded-4 ms-2">ع</span> عدسة
            </div>
            <p class="fs-6 text-gray text-wrap fw-light mb-4">
              مدونة متخصصة في فن التصويرالفوتوغرافي؛ نشارك معكم أسرار المحترفين
              ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className="mb-4">
              <Link
                to={data.social.twitter}
                className="text-gray me-0 p-2 rounded-3 border-gray m-1 bg-dark-gray hover-bg-orange"
              >
                <i class="fa-brands fa-x-twitter "></i>
              </Link>
              <Link
                to={data.social.github}
                className="text-gray p-2 rounded-3 border-gray m-1 bg-dark-gray hover-bg-orange"
              >
                <i class="fa-brands fa-github"></i>
              </Link>
              <Link
                to={data.social.linkedin}
                className="text-gray p-2 rounded-3 border-gray m-1 bg-dark-gray hover-bg-orange"
              >
                <i class="fa-brands fa-linkedin"></i>
              </Link>
              <Link
                to={data.social.youtube}
                className="text-gray p-2 rounded-3 border-gray m-1 bg-dark-gray hover-bg-orange"
              >
                <i class="fa-brands fa-youtube"></i>
              </Link>
            </div>
          </div>
          <div class="mb-2 col-lg-3 col-md-6 mt-md-0 mb-md-3 mt-4 pe-md-5">
            <h6 class="text-white mb-2 px-5">استكشف</h6>
            <ul class="list-unstyled p-3 pb-0">
              <li class="my-2 hover-translateXright">
                <Link
                  className="text-gray text-decoration-none fw-light hover-color-orange"
                  aria-current="page"
                  to="/"
                >
                  الرئيسية
                </Link>
              </li>
              <li class="my-2 hover-translateXright">
                <Link
                  className="text-gray text-decoration-none fw-light hover-color-orange"
                  aria-current="page"
                  to="/blog"
                >
                  المدونة
                </Link>
              </li>
              <li class="my-2 hover-translateXright">
                <Link
                  className="text-gray text-decoration-none fw-light hover-color-orange"
                  aria-current="page"
                  to="/us"
                >
                  من نحن
                </Link>
              </li>

            </ul>
          </div>
          <div class="mb-2 col-lg-3 col-md-6 mt-md-0 mt-4">
            <h6 class="text-white mb-2 px-5">التصنيفات</h6>
            <ul class="list-unstyled p-3 pb-0">

              {
                category.map(item =>
                  <li class="my-2 hover-translateXright">
                    <Link
                      state={{ categoryName: item.name, page: 1 }}
                      className="text-gray text-decoration-none fw-light hover-color-orange"
                      to="/blog"
                    >
                      {item.name}
                    </Link>
                  </li>

                )
              }

            </ul>
          </div>
          <div class="mb-5 col-lg-3 col-md-6 mt-md-0 mt-4">
            <h6 class="text-white mb-3 px-5">ابقى على اطلاع</h6>
            <p className="fw-light text-gray">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <form className='row w-100 g-3 m-1'>
              <input type="email" placeholder='أدخل بريدك الإلكتروني' className='rounded-4 p-3 py-2 bg-dark-gray border-gray fw-light' />
              <button type='submit' className='rounded-5 py-2 bg-orange text-white border-0 hover' for="email">اشترك</button>
            </form>
          </div>

        </div>
      </div>
      <div class="border-top text-center">
        <div className="container d-flex justify-content-between flex-column flex-md-row">
          <p class="text-gray fw-light fa-6 mt-4">© 2026 عدسة صنع بكل <i className="fa-solid fa-heart color-orange mx-1"></i> جميع الحقوق محفوظة.</p>
          <div class="d-flex gap-3 justify-content-center mt-md-4">
            <Link to="/" class="text-decoration-none text-gray fw-light fs-6 hover-color-orange">
              سياسة الخصوصية
            </Link>
            <Link to="/" class="text-decoration-none text-gray fw-light fs-6 hover-color-orange">
              شروط الخدمة
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}
