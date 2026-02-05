

export default function Search({ searchInput, setsearchInput, categories  , filterCategory , setfilterCategory  , setpage}) {


  return (
    <div className="bg-black py-4 position-sticky sticky-top border-bottom ">
      <div className="container-md d-md-flex justify-content-md-between">
        <div className="d-flex p-3 position-relative p-md-0 col-md-3">
        <input
          class="form-control me-2 border-bg-gray py-3 rounded-4 text-white"
          type="text"
          placeholder="ابحث في المقالات..."
          aria-label="Search"
          value={searchInput}
          onChange={(e)=> setsearchInput(e.target.value)}
        />
        <span className="position-absolute  start-2 bottom-35 ms-4"><i className="fa-solid fa-search "></i></span>
      </div>

      <div className="d-flex px-5 px-md-0 justify-content-center gap-2 text-center flex-wrap my-md-2">
        <button onClick={() => {setfilterCategory(null)}} className={`rounded-4 p-2 ${filterCategory === null ? "text-white bg-orange border-0" : "text-gray border-bg-gray hover-border-change "} text-nowrap`}>جميع المقالات</button>
        {
            categories.map((item,index) => 
                <button key={index} onClick={() => { setfilterCategory(item.name) ,setpage(1)}} className={` rounded-4 p-2 ${filterCategory == item.name ? "text-white bg-orange border-0" : "text-gray border-bg-gray hover-border-change"}  text-nowrap`}>{item.name}</button>
            )
        }
      </div>
      </div>
    </div>
  );
}
