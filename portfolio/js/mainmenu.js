window.addEventListener("load", () => {

    const mainMenuLi = document.querySelectorAll("#mainmenu_list>li>a")

    let selectedMenu = null;

    initEvent()


    function initEvent() {

        for (item of mainMenuLi) {

            item.addEventListener("mouseenter", activeMenu)

        }


    }

    function activeMenu() {


        if (selectedMenu != null && selectedMenu != this) {
            selectedMenu.parentElement.classList.remove("selected")
        }

        if (selectedMenu != this) {
            selectedMenu = this;
            selectedMenu.parentElement.classList.add("selected")
        }





    }


})