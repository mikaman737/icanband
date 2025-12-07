window.addEventListener("load", () => {

    const contentsWrap = document.querySelectorAll(".contents_wrap")

    let isWheel = false;
    let windowHeight = window.innerHeight
    let endY;
    let wheelNum = 0;



    //메뉴바영역
    const menuLi = document.querySelectorAll("#menu_list>li")

    let selectedMenu = menuLi[0];
    let menuLength = menuLi.length



    init()
    initEvent()


    function init() {

        gsap.set(contentsWrap, { height: windowHeight })

    }

    function initEvent() {

        window.addEventListener("mousewheel", windowWheel)

        window.addEventListener("resize", visualReset)

        // 메뉴바
        for (item of menuLi) {

            item.addEventListener("click", clickMenu)

        }

    }


    function visualReset() {

        gsap.set(contents, { height: windowHeight })

    }

    function scrollSlide(num) {

        if (selectedMenu != menuLi[num]) {

            endY = windowHeight * num

            gsap.to("body,html", {

                scrollTop: endY, duration: 0.5, onComplete: () => {

                    isWheel = false;

                }
            })

        }

    }

    function windowWheel(e) {

        if (e.wheelDelta <= -120 && wheelNum < menuLength && isWheel == false) {

            wheelNum++

            isWheel = true;

            scrollSlide(wheelNum)
            activeMenu(wheelNum)
            windowScroll(wheelNum)

        } else if (e.wheelDelta > -120 && wheelNum > 0 && isWheel == false) {

            wheelNum--

            isWheel = true;

            scrollSlide(wheelNum)
            activeMenu(wheelNum)
            windowScroll(wheelNum)

        }

    }



    function clickMenu() {

        clickNum = getIndex(this)


        scrollSlide(clickNum)
        activeMenu(clickNum)

    }

    function getIndex(checkMenu) {

        let checkIndex = 0;

        while ((checkMenu = checkMenu.previousElementSibling) != null) {
            checkIndex++;
        } return checkIndex;

    }


    function activeMenu(num) {

        if (selectedMenu != null && selectedMenu != menuLi[num]) {

            selectedMenu.classList.remove("on")
            selectedMenu.children[0].classList.remove("on")
            selectedMenu.children[0].children[0].classList.remove("on")

        }

        if (selectedMenu != menuLi[num]) {

            selectedMenu = menuLi[num];
            selectedMenu.children[0].classList.add("on")
            selectedMenu.children[0].children[0].classList.add("on")

        }

    }






})