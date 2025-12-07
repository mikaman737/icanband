window.addEventListener("load", () => {

    const contents = document.querySelectorAll(".content_wrap")

    // 비쥬얼영역
    const visualText = document.querySelector("#visual_text_title")
    const visualTextTitle = document.querySelector("#visual_text_step")
    const visualTextSubTitle = document.querySelector("#visual_text_time")
    const visualTextInfoWrap = document.querySelector("#visual_text_info")
    const visualTextInfoTitle = document.querySelector("#visual_text_info_title")
    const visualTextInfoSubTitle = document.querySelector("#visual_text_info_subtitle")
    const visualImg = document.querySelector("#visual_img")

    // 스킬영역
    const skillbox = document.querySelector("#content_img")
    const triAll = document.querySelectorAll(".tri_all")
    const contentText = document.querySelectorAll(".content_title")
    const skillTextBottom = document.querySelector("#content_bottom_text")
    const skillImg = document.querySelectorAll(".content_skill_img")
    const skillTextTitle = document.querySelectorAll(".content_skill_text_title")
    const skillTextSubTitle = document.querySelectorAll(".content_skill_text_subtitle")

    // 키워드영역
    const circleWrap = document.querySelectorAll(".circle_wrap")
    const keywordBg = document.querySelector("#keyword_bg_wrap")
    const keywordText = document.querySelector("#keyword_text_wrap")

    // 스탭영역
    const stepTitle = document.querySelectorAll(".step_dt")
    const stepSubTitle = document.querySelectorAll(".step_dd")

    //메뉴바영역
    const menuLi = document.querySelectorAll("#menu_list>li")


    let windowHeight = window.innerHeight
    let endY;
    let isWheel = false;
    let wheelNum = 0;

    let scrollHeight;

    //메뉴바
    let selectedMenu = menuLi[0];
    let menuLength = menuLi.length

    init()
    initEvent()
    intro()

    function init() {

        gsap.set(contents, { height: windowHeight })

    }

    function initEvent() {

        window.addEventListener("resize", visualReset)

        if ("onwheel" in window) {
            // wheel 이벤트 사용
            window.addEventListener("wheel", windowWheel);
        } else if ("onmousewheel" in window) {
            // mousewheel 이벤트 사용
            window.addEventListener("mousewheel", windowWheel);
        } else {
            // DOMMouseScroll 이벤트 사용
            window.addEventListener("DOMMouseScroll", windowWheel);
        }

        window.addEventListener("scroll", windowScroll)

        // 메뉴바
        for (item of menuLi) {

            item.addEventListener("click", clickMenu)

        }

    }



    function visualReset() {

        windowHeight = window.innerHeight;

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

    function intro() {

        gsap.to(visualImg, {
            x: 0, opacity: 1, duration: 1, ease: "power1.out", onComplete: () => {

                visualImg.classList.add("on")
            }
        })
        gsap.to(visualTextTitle, {
            x: 0, opacity: 1, duration: 0.5, ease: "power1.out", onComplete: () => {
                visualText.classList.add("on")

                visualTextInfoWrap.classList.add("on")
            }
        })

        gsap.to(visualTextSubTitle, {
            x: 0, opacity: 1, duration: 0.5, ease: "power1.out", onComplete: () => {

            }
        })
        gsap.to(visualTextInfoTitle, {
            y: 0, duration: 1, delay: 0.6, ease: "power1.out", onComplete: () => {

                visualTextInfoTitle.classList.add("on")

            }
        })

        gsap.to(visualTextInfoSubTitle, { y: 0, duration: 1, delay: 0.6, ease: "power1.out" })

    }

    function windowScroll(num) {

        scrollHeight = window.pageYOffset

        let stepNum = num + 1;

        if (scrollHeight >= windowHeight && scrollHeight < windowHeight * 2) {

            gsap.to(triAll[0], { top: 55, opacity: 1, duration: 1, ease: "power1.out" })
            gsap.to(triAll[1], { left: 365, opacity: 1, duration: 1, ease: "power1.out" })
            gsap.to(triAll[2], { top: 210, opacity: 1, duration: 1, ease: "power1.out" })
            gsap.to(triAll[3], {
                left: 75, opacity: 1, duration: 1, ease: "power1.out", onComplete: () => {


                    for (i = 0; i < skillTextTitle.length; i++) {

                        gsap.to(skillTextTitle[i], { x: 0, duration: 1.3, opacity: 1, delay: 0.2 * i, ease: "power1.out" })

                    }

                    for (i = 0; i < skillTextSubTitle.length; i++) {

                        gsap.to(skillTextSubTitle[i], { x: 0, delay: 0.2 * i, opacity: 1, duration: 1, ease: "power1.out" })

                    }

                    gsap.to(skillImg, {
                        y: 0, duration: 1, opacity: 1, delay: 0.2, ease: 'power1.out', onComplete: () => {


                        }
                    })


                }
            })

            gsap.to(contentText[0], { y: 0, opacity: 1, duration: 1, delay: 0.6, ease: "power1.out" })
            gsap.to(skillTextBottom, { y: 0, opacity: 1, duration: 1, delay: 1, ease: "power1.out" })

        }

        if (scrollHeight >= windowHeight * 2 && scrollHeight < windowHeight * 3) {

            gsap.to(contentText[1], { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power1.out" })
            gsap.to(keywordBg, { x: 0, rotate: 45, duration: 1, ease: "power1.out" })
            gsap.to(circleWrap, { opacity: 1, duration: 1, ease: 'power1.out' })
            gsap.to(keywordText, { y: 0, duration: 1, ease: "power1.out" })


        }

        if (scrollHeight >= windowHeight * 3 && scrollHeight < windowHeight * 4) {

            gsap.to(contentText[2], { y: 0, opacity: 1, duration: 1, delay: 0.2, ease: "power1.out" })
            gsap.to(stepTitle, { y: 0, duration: 1, ease: "power1.out" })
            gsap.to(stepSubTitle, { x: 0, duration: 1, ease: "power1.out" })

        }

        if (scrollHeight >= windowHeight * 4 && scrollHeight < windowHeight * 5) {

            gsap.to(contentText[3], { y: 0, opacity: 1, duration: 0.8, ease: "power1.out" })

        }



    }


    //메뉴바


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