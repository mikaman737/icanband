window.addEventListener("load", () => {

    const menuLi = document.querySelectorAll("#menu_list>li>p")




    let selectedMenu = menuLi[0];

    // for (item of menuLi) {
    //     item.style.border = "solid 3px red"
    // }

    init()
    initEvent()


    function init() {



    }

    function initEvent() {


        for (item of menuLi) {

            item.addEventListener("click", activeMenu)

        }


    }

    function activeMenu() {

        if (selectedMenu != null && selectedMenu != this) {

            selectedMenu.classList.remove("on")
            selectedMenu.children[0].classList.remove("on")

        }

        if (selectedMenu != this) {

            selectedMenu = this;
            selectedMenu.classList.add("on")
            selectedMenu.children[0].classList.add("on")

        }


    }



})