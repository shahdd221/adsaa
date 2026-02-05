import React, { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Search from "../Component/Blog/Search";
import { categories } from "/posts.json";
import { posts } from "/posts.json";
import Display from "../Component/Blog/Display";
import { useState } from "react";
import Categories from "../Component/Home/Categories";


export default function Blog() {
  const data = posts;
  const category = categories;
  const location = useLocation();
  const incomeCategory = location.state?.categoryName || null;
  const pageDefult = location.state?.page || 1;
  const [filterCategory, setfilterCategory] = useState(incomeCategory);
  useEffect(()=>setfilterCategory(incomeCategory),[location])
  useEffect(()=>setpage(pageDefult),[location])
  const [page, setpage] = useState(pageDefult);
  const [searchInput, setsearchInput] = useState("")

  return (
    <>

      <div className="bgimage d-flex justify-content-center py-5 mt-5 text-center min-hight-50">
        <div className="container pt-5 mt-2">
          <span className="border-bg-orange rounded-5 py-2 px-3 color-orange">
            <i className="fa-solid fa-file ms-1"></i>
            مدونتنا
          </span>
          <h1 className="text-white fa-3x mt-4 pb-3">
            اسكتشف <span className="text-warning"> مقالاتنا </span>
          </h1>
          <p className="text-gray m-2 fs-5">
            اكتشف الدروس والرؤي وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </div>

      <Search
        categories={category}
        filterCategory={filterCategory}
        setfilterCategory={setfilterCategory}
        page={page}
        setpage={setpage}
        data={data}
        searchInput={searchInput}
        setsearchInput={setsearchInput}
      />
      <Display
        data={data}
        categories={category}
        filterCategory={filterCategory}
        setfilterCategory={setfilterCategory}
        page={page}
        setpage={setpage}
        searchInput={searchInput}
        setsearchInput={setsearchInput}
      />

    </>
  );
}
