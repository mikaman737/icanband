window.addEventListener("load", ()=>{


   const mobileMenuWrap=document.querySelector("#mobile_menu")
   const header=document.querySelector("header")
   const menuBtn=document.querySelector(".menu_btn")
   const menuList=document.querySelector("#menu_list")
   const mobileMenu=document.querySelectorAll("#menu_list>li>a")
   const closeBtn=document.querySelector(".x_mark")
   const mobileSubMenu=document.querySelectorAll(".mobilesubmenu_list>li")
   const grayLayer=document.createElement("div")
   grayLayer.id="mobile_graylayer"
   const visualImg=document.querySelectorAll("#visual_list>li")
   const visualText=document.querySelector("#visual_text")
   const plusBtn=document.querySelectorAll(".mobile_icon")
   // const homeLi=menuList.children[0]

   let mobileMenuWidth=window.innerWidth*0.8;
   let selectedMenu=null;
   let closeHeight=55;
   let openHeight=null;

   init()
   initEvent()

   function init(){
    gsap.set(mobileMenuWrap, {width:mobileMenuWidth, height:window.innerHeight, right:-mobileMenuWidth, display:"none"})
   }

   function initEvent(){

    menuBtn.addEventListener("click", showMobileMenu)
    closeBtn.addEventListener("click", hideMobileMenu)
    
    for(item of mobileMenu){
     item.addEventListener("click", openSubMenu)
     item.addEventListener("focus", openSubMenu)
    }
    for(item of mobileSubMenu){
        item.addEventListener("click", closeSubMenu)
    }

    grayLayer.addEventListener("click", hideMobileMenu)

   //  homeLi.addEventListener("click", hideMobileMenu)
 
   }

   function showMobileMenu(){

    gsap.set("body,html", {overflow:"hidden"})
    gsap.set(mobileMenuWrap, {display:"block"})
    gsap.to(mobileMenuWrap, {right:0, duration:0.4, ease:"power1.out"})
    gsap.set(grayLayer, {display:"block"})
    header.append(grayLayer)
    gsap.set(visualImg, {opacity:0.2})
    gsap.set(visualText, {opacity:0.2})
   
   }

   function hideMobileMenu(){
    
    if(selectedMenu!=null && selectedMenu!=this){
        gsap.set(selectedMenu.parentElement, {height:closeHeight})
        selectedMenu.nextElementSibling.classList.remove("mobile_selected")
    }

    selectedMenu=null;

    gsap.to(mobileMenuWrap, {right:-mobileMenuWidth, duration:0.5, ease:"power1.out", onComplete:()=>{
        gsap.set(mobileMenuWrap, {display:"none"})
        gsap.set("body,html", {overflow:"visible"})
    }})
    gsap.set(grayLayer, {display:"none"})
    gsap.set(visualImg, {opacity:1})
    gsap.set(visualText, {opacity:1})

   }

   function openSubMenu(){
    
    if(selectedMenu!=null && selectedMenu!=this){
        gsap.to(selectedMenu.parentElement, {height:closeHeight, duration:0.3, ease:"power1.out"})
        selectedMenu.nextElementSibling.classList.remove('mobile_selected')
    }

    if(selectedMenu!=this){
        selectedMenu=this;
        openHeight=closeHeight+(closeHeight*selectedMenu.nextElementSibling.nextElementSibling.children.length)
        gsap.to(selectedMenu.parentElement, {height:openHeight, duration:0.3, ease:"power1.out"})
        selectedMenu.nextElementSibling.classList.add("mobile_selected")
    }
   }

   function closeSubMenu(){

    gsap.to(selectedMenu.parentElement, {height:closeHeight, duration:0.3, ease:'power1.out'})
    selectedMenu.nextElementSibling.classList.remove('mobile_selected')
    selectedMenu=null;

   }

})