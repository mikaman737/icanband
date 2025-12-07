



document.addEventListener("DOMContentLoaded", () => {

    const mainMenu = document.querySelectorAll("#mainmenu_list>li>a")
    const subMenuList = document.querySelectorAll(".submenu_list")
    const subMenuLi = document.querySelectorAll(".submenu_list>li")
    const headerWrap = document.querySelector("#header_wrap")

    let selectedMenu = null;

    for (const item of mainMenu) {
        item.addEventListener("mouseenter", showSubMenu)
    }




    function showSubMenu() {
        if (selectedMenu != null && selectedMenu != this) {
            selectedMenu.parentElement.classList.remove("selected")
        }

        if (selectedMenu != this) {
            selectedMenu = this;
            selectedMenu.parentElement.classList.add("selected")
        }

        gsap.to(headerWrap, { height: 200, opacity: 1, duration: 0.5, ease: "power1.out" })
        gsap.set(subMenuList, { display: "block" })
        gsap.to(subMenuList, { opacity: 1, duration: 0.5, ease: "power1.out" })

    }








})