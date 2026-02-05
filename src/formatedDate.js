
const  formatedDate = (data)=>{
    const date = new Date(data);
    return ( date.toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }))
}
export default formatedDate;