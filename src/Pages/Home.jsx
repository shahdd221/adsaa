import { Link } from "react-router-dom";
import SectionSpecial from "../Component/Home/SectionSpecial";
import { posts } from "/posts.json";
import { categories } from "/posts.json";
import Categories from "../Component/Home/Categories";
import Newest from "../Component/Home/Newest";
import Subscribe from "../Component/Home/Subscribe";


export default function Home() {
  const data = posts;
  const category = categories;



  return (
    <>
      <div className="bgimage d-flex justify-content-center py-5 mt-5 text-center">
        <div className="container pt-5 mt-2">
          <span className="border-bg-orange rounded-5 py-2 px-3 text-white fa-xs">
            مرحباً بك في عدسة
          </span>
          <h1 className="text-white fa-3x mt-4 pb-3">
            اكتشف <span className="text-warning"> فن </span> <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="text-gray m-2 fs-5">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير .
          </p>
          <div className="p-4 my-4 d-flex flex-column gap-2 flex-md-row mx-md-5 justify-content-md-center">
            <Link
              className=" text-decoration-none rounded-5 bg-orange text-white text-center mt-2 p-3 px-5 hover"
              to="/blog"
            >
              استكشف المقالات <i className="fa-solid fa-arrow-left"></i>
            </Link>
            <Link
              className=" text-decoration-none rounded-5 bg-transparent border text-white text-center mt-2 p-3 px-5 hover-btn-hero"
              to="/us"
            >
              <i className="fa-solid fa-circle-info  ms-2"></i> اعرف المزيد
            </Link>
          </div>
          <div className="row p-4 g-4 g-md-3 justify-content-md-center">
            <div className="col-6 col-md-2">
              <div className="rounded-5 border-bg-gray p-3 scaled">
                <i className="fa-solid fa-newspaper color-orange fs-4"></i>
                <p className="fs-5 text-warning m-0">+50</p>
                <p className="text-gray fa-x m-0">مقالة</p>
              </div>
            </div>
            <div className="col-6 col-md-2">
              <div className="rounded-5 border-bg-gray p-3 scaled">
                <i className="fa-solid fa-users color-orange fs-4"></i>
                <p className="fs-5 text-warning m-0">+10ألف</p>
                <p className="text-gray fa-x m-0">قارىء</p>
              </div>
            </div>
            <div className="col-6 col-md-2">
              <div className="rounded-5 border-bg-gray p-3 scaled">
                <i className="fa-solid fa-folder-open color-orange fs-4"></i>
                <p className="fs-5 text-warning m-0">4</p>
                <p className="text-gray fa-x m-0">تصنيفات</p>
              </div>
            </div>
            <div className="col-6 col-md-2">
              <div className="rounded-5 border-bg-gray p-3 scaled">
                <i className="fa-solid fa-pen-nib color-orange fs-4"></i>
                <p className="fs-5 text-warning m-0">6</p>
                <p className="text-gray fa-x m-0">كاتب</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <SectionSpecial data={data} />
      <Categories category={category} />
      <Newest data={data} />
      <Subscribe data={data} />
    </>
  );
}
