window.addEventListener("load", ()=>{

   const introImg = document.querySelectorAll(".intro_img_wrap")

   const contentWrap = document.querySelectorAll(".content_wrap")
   const triAll = document.querySelectorAll(".tri_all")
   const triWrap = document.querySelector("#content_img")
   const visualImg = document.querySelector("#visual_img")


   let windowHeight = window.innerHeight
   let contentsLength = contentWrap.length

   init()
   initEvent()

   function init(){

      gsap.set("body,html", {height:windowHeight * contentWrap.length})

      gsap.set(contentWrap, {height: windowHeight})

      for(i=0; i<contentWrap.length; i++){

         gsap.set(contentWrap[i], {top:windowHeight * [i]})

      }
      // for(i=0; i<contentWrap.length; i++){
      //    contentWrap[i].style.top=windowHeight*i+'px'
      // }

   }

   function initEvent(){

      window.addEventListener("scroll", windowScroll)

   }


   function windowScroll(){

      let scrollHeight = window.pageYOffset
      gsap.set(introImg[0], {top:300 + scrollHeight / 80})
      gsap.set(introImg[1], {top:-300 + scrollHeight / 20})
      gsap.set(introImg[2], {top:-300 + scrollHeight / 20})

      gsap.set(contentWrap[0], {top: 0 - scrollHeight / 3 })
      gsap.set(contentWrap[1], {top: windowHeight - scrollHeight / 3 })
      gsap.set(contentWrap[2], {top: windowHeight *2 - scrollHeight / 3  })
      gsap.set(contentWrap[3], {top: windowHeight *3 - scrollHeight / 3 })

   }








})