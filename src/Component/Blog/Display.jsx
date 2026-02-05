import React, { useState } from "react";
import NewestCard from "../Home/NewestCard";


export default function Display({
  data,
  formated,
  filterCategory, setfilterCategory,
  page, setpage,
  searchInput, setsearchInput
}) {
  const [gORL, setgORL] = useState("g");




  const filterData = filterCategory == null && searchInput == "" ? data : data.filter((item) => {
    if (filterCategory == null && searchInput != "") return filterCategory == item.category ||
      (item.title.toLowerCase().includes(searchInput.toLowerCase()) || item.excerpt.toLowerCase().includes(searchInput.toLowerCase()))
    else return filterCategory == item.category &&
      (item.title.toLowerCase().includes(searchInput.toLowerCase()) || item.excerpt.toLowerCase().includes(searchInput.toLowerCase()))
  })

  const numOfPages = Math.ceil(filterData.length / 6);
  const arrPages = new Array();
  for (var i = 1; i <= numOfPages; i++) { arrPages.push(i) }


  return (
    <div className="py-5 bg-black px-4">
      <div className="container-md">
        <div className="px-md-4 d-flex justify-content-between align-items-baseline py-2">
          <span className="text-gray">
            عرض{" "}
            <span className="text-white">
              {filterData.length}
            </span>{" "}
            مقالات {
              filterCategory ? <span className="text-gray"> في <span className="color-orange"> {filterCategory}</span></span> : ""
            }
          </span>
          <div className="d-flex align-items-center gap-2">
            <div className="border-bg-gray p-1 rounded-4 d-flex">
              <button
                onClick={() => setgORL("g")}
                className={`border-0 rounded-3 m-1 ${gORL !== "g" ? "bg-transparent text-gray" : " text-white bg-orange "}`}
              >
                <i className="fa-solid fa-grid-horizontal my-2"></i>
              </button>
              <button
                onClick={() => setgORL("l")}
                className={`border-0 rounded-3 m-1 ${gORL !== "l" ? "bg-transparent text-gray" : "text-white bg-orange"}`}
              >
                <i className="fa-solid fa-list my-2"></i>
              </button>
            </div>
            {filterCategory || searchInput != "" ? <button onClick={() => { setfilterCategory(null), setsearchInput("") }} className="border-0 bg-transparent text-gray hover-color-orange"><i className="fa-solid fa-close"></i> مسح الفلاتر</button> : ""}
          </div>
        </div>
        <div className={`d-md-flex flex-md-row flex-md-wrap ${filterData.length == 0 ?"justify-content-md-center":"" } `}>
        {
          filterData.length == 0 ? (
            
              <div className="row text-center py-5">
                <div className="col-12 py-5 ">
                  <span className="border-bg-gray rounded-5 text-white p-3 pt-4">
                    <i className='fa-regular fa-face-frown fs-1 text-gray '></i>
                  </span>
                  <h2 className='text-white fw-bold mt-5'>لا توجد مقالات </h2>
                  <p className="text-gray m-2 fs-5 mt-3">
                    حاول تعديل البحث أو الفلتر للعثور على ما تبحث عنه.
                  </p>
                  <div className="p-4 my-4 d-flex flex-column gap-2 flex-md-row mx-md-5 justify-content-md-center">
                    <button
                      className="border-0 text-decoration-none fw-bold rounded-5 bg-orange text-white text-center mt-2 p-3 px-5 hover"
                      onClick={() => { setfilterCategory(null), setsearchInput("") }}
                    >
                      <span className="fa-solid fa-arrows-rotate"></span> إعادة تعيين الفلاتر
                    </button>
                  </div>
                </div>
              </div>
            )
            :
            
          filterData.slice(page * 6 - 6, page * 6).map((item) => (
              <div className={` ${gORL == "l" ? "col-md-12" : "col-md-6 col-lg-4"}`}>
                <div className="p-md-3 h-100 ">
                  <NewestCard gORL={gORL} item={item} formated={formated} />
                </div>
              </div>
              ))
        }</div>

        {numOfPages > 1 ? <div className="d-flex p-4 justify-content-center mt-5">
          <button disabled={page == 1} onClick={() => setpage(page - 1)} className="hover-border-change border-bg-gray p-2 text-white rounded-3"><i className="fa-solid fa-angle-right"></i></button>
          {arrPages.map(item =>
            <button onClick={() => { setpage(item) }} key={item} className={`p-2 px-3 mx-1 text-white rounded-3 ${page == item ? "bg-orange border-0" : "hover-border-change border-bg-gray"}`}>{item}</button>

          )}

          <button disabled={page == numOfPages} onClick={() => setpage(page + 1)} className="hover-border-change border-bg-gray p-2 text-white rounded-3"><i className="fa-solid fa-angle-left"></i></button>
        </div> : ""}
      </div>
    </div>
  );
}
