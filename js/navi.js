document.addEventListener("DOMContentLoaded",()=>{


   const headerWrap=document.querySelector("#header_wrap")
   const mainMenu=document.querySelectorAll("#mainmenu_list>li>a")
   const subMenuList=document.querySelectorAll(".submenu_list")
   const subMenuLi=document.querySelectorAll(".submenu_list>li")
   
   


   let selectedMenu=null;
   let checkIndex=0;
   let selectedIndex=0;

   initEvent()

   function initEvent(){

      for(const item of mainMenu){
         item.addEventListener("mouseenter", showSubMenu)
      }
      headerWrap.addEventListener("mouseleave", hideSubMenu)
   }

   function showSubMenu(){     

      if(selectedMenu!=null && selectedMenu!=this){
         selectedMenu.parentElement.classList.remove("selected")
         let oldSubMenu=selectedMenu.nextElementSibling;
         gsap.to(oldSubMenu, {top:-20, opacity:0, duration:0.3, ease:"power1.out", onComplete:()=>{
            gsap.set(oldSubMenu, {display:'none'})
         }})        
      }

      if(selectedMenu!=this){
         selectedMenu=this;
         selectedMenu.parentElement.classList.add("selected")
         gsap.to(headerWrap, {height:230, duration:0.2, ease:"power1.out"})
         gsap.set(this.nextElementSibling, {display:"block"})
         gsap.to(this.nextElementSibling, {top:0, opacity:1, delay:0.1, duration:0.3, ease:"power1.out"})
      }

     
   }

   function hideSubMenu(){

      if(selectedMenu!=null && selectedMenu!=this){
         selectedMenu.parentElement.classList.remove("selected")
         gsap.to(headerWrap, {height:140, duration:0.2, ease:"power1.out"})
         let oldSubMenu=selectedMenu.nextElementSibling;
         gsap.set(oldSubMenu, {top:-20, opacity:0, display:'none'})
      }
      

      selectedMenu=null;

   }

   function getIndex(checkMenu){
      selectedIndex=0;
      while((checkMenu=checkMenu.previousElementSibling)!=null){
         selectedIndex++;
      }
      return selectedIndex;

   }







   //  const headerWrap=document.querySelector("#header_wrap")
   //  const mainMenu=document.querySelectorAll("#mainmenu_list>li>a")
   //  const subMenuList=document.querySelectorAll(".submenu_list")
   //  const subMenuLi=document.querySelectorAll(".submenu_list>li")


   //  let selectedMenu=null;

   //  initEvent();

   //  function initEvent(){

   //      for(const item of mainMenu){
   //          item.addEventListener("mouseenter", showSubMenu)
   //          item.addEventListener("focus", showSubMenu)
   //      }
   //      for(const item of subMenuList){
   //          item.addEventListener("mouseenter", showSubMenu)
   //      }
   //      headerWrap.addEventListener("mouseleave", hideSubMenu)
   //      for(const item of subMenuLi){
   //          item.addEventListener("mouseenter", showSubMenu)
   //      }

   //  }


   //  function showSubMenu(){

   //      if(selectedMenu!=null && selectedMenu!=this){
   //          selectedMenu.parentElement.classList.remove("selected")
   //      }

   //      if(selectedMenu!=this){
   //          selectedMenu=this;
   //          selectedMenu.parentElement.classList.add("selected")
   //      }

   //      gsap.to(headerWrap, {height:340, opacity:1, duration:0.5, ease:"power1.out"})
   //      gsap.set(subMenuList, {display:"block"})
   //      gsap.to(subMenuList, {opacity:1, delay:0.1, duration:0.3, ease:"poewr1.out"})
   //      gsap.set(subMenuLi, {display:"block"})
   //      gsap.to(subMenuLi, {opacity:1, delay:0.1, duration:0.3, ease:"poewr1.out"})

   //  }
    
   //  function hideSubMenu(){

   //      if(selectedMenu!=null && selectedMenu!=this){
   //          selectedMenu.parentElement.classList.remove("selected")
   //      }

   //      gsap.to(headerWrap, {height:140, duration:0.3, ease:"power1.out"})
   //      gsap.set(subMenuList, {opacity:0, display:"none"})

   //      selectedMenu=null;

   //  }

})