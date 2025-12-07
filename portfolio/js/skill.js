

window.addEventListener("load", ()=>{

   const contents = document.querySelector(".content_1")
   const skillbox = document.querySelector("#content_img")

   let scrollHeight;

   initEvent()

   function initEvent(){

      window.addEventListener("scroll", windowScroll)

   }

   function windowScroll(){

      scrollHeight = window.pageYOffset


   }





})