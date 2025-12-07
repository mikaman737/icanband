

window.addEventListener("load", () => {

    const visual = document.querySelectorAll("#visual_list>li") //전체 비쥬얼 찾기 
    const visualText = document.querySelectorAll(".visual_text") //전체 비쥬얼 텍스트 찾기
    const leftBtn = document.querySelector("#left_btn") //왼쪽 버튼
    const rightBtn = document.querySelector("#right_btn") // 오른쪽 버튼
    const visualWrap = document.querySelector('#visual_wrap')
    const dotList = document.querySelectorAll("#dot_list>li")


    let visualWidth = window.innerWidth; // 반응형으로 만들어주기위해 전체 비쥬얼의 크기를 window.innerWidth 로 잡음
    let currentIndex = 0;  //currenIndex는 현재 선택된 비쥬얼의 초기값
    let nextIndex = null;
    let isSlide = false;
    let isNext = false;
    let timer = null;
    let overIndex = 0;
    let selectedDot = dotList[0];


    init()
    initEvent()
    autoSlide()

    function init() {

        gsap.set(visual, { width: visualWidth, left: visualWidth, opacity: 0 }) //초기값 설정을 3개의 li 중에 첫번째 li가 먼저 나오게끔 하는 작업
        gsap.set(visual[0], { scale: 1, left: 0, opacity: 1 }) // 첫번째 li를 left:0 으로 잡아놓아 맨처음에 보여주게하는 작업

    }

    function initEvent() {
        window.addEventListener("resize", visualReset)
        rightBtn.addEventListener("click", addOverIndex)
        leftBtn.addEventListener("click", backOverIndex)
        for (const item of dotList) {
            item.addEventListener("mouseenter", overDot)
        }
        visualWrap.addEventListener('mouseenter', stopAutoSlide)
        visualWrap.addEventListener('mouseleave', autoSlide)
    }



    function visualReset() {

        visualWidth = visualWrap.offsetWidth;

        gsap.set(visual, { width: visualWidth })

    }

    function overDot() {

        overIndex = getIndex(this)

        activateDot(overIndex)
        slideVisual(overIndex)

    }

    function addOverIndex() {
        // overIndex의 초기값을 지정해줘야 적용됌
        overIndex++;

        if (overIndex >= visual.length) {
            overIndex = 0;
        }

        slideVisual(overIndex)
        activateDot(overIndex)

    }

    function backOverIndex() {

        overIndex--;

        if (overIndex < 0) {
            overIndex = visual.length - 1;
        }

        slideVisual(overIndex)
        activateDot(overIndex)

    }

    function getIndex(checkMenu) {

        let checkIndex = 0;

        while ((checkMenu = checkMenu.previousElementSibling) != null) {
            checkIndex++;
        }
        return checkIndex;

    }

    function activateDot(index) {

        if (selectedDot != null && selectedDot != dotList[index]) {
            selectedDot.classList.remove("selected")
        }

        if (selectedDot != dotList[index]) {
            selectedDot = dotList[index]
            selectedDot.classList.add("selected")
        }

        slideVisual(overIndex)

    }


    function autoSlide() {

        if (isNext == false) {

            timer = setInterval(addOverIndex, 3000)

            isNext = true

        }


    }


    function stopAutoSlide() {

        if (isNext == true) {

            clearInterval(timer)

        }

        isNext = false;


    }


    function slideVisual(index) {

        // 컴퓨터에게 클릭했을때의 현재의 번수를 알려주기 위해서 currentIndex를 변수로 지정
        // nextIndex 는 current의 +1 로 지정해주어 다음에 나올 비쥬얼의 번수를 지정해준다.

        if (isSlide == false) {


            nextIndex = index;

            if (nextIndex > currentIndex) {
                isSlide = true;
                //gsap.set(visualText[currentIndex], {opacity:0})
                gsap.to(visual[currentIndex], { left: -visualWidth, opacity: 0, duration: 0.5, ease: "power1.out" })
                gsap.set(visual[nextIndex], { scale: 1.5, left: visualWidth, opacity: 0 })
                gsap.set(visualText[nextIndex], { translateY: 100, opacity: 0 })
                gsap.to(visual[nextIndex], {
                    left: 0, opacity: 1, duration: 0.5, ease: "power1.out", onComplete: () => {
                        gsap.to(visual[nextIndex], {
                            scale: 1, duration: 0.5, ease: "power1.out", onComplete: () => {
                                gsap.to(visualText[nextIndex], { translateY: 0, opacity: 1, duration: 0.8, ease: 'power1.out' })

                            }
                        })
                        isSlide = false;
                    }
                })

                currentIndex = nextIndex;
            } else if (nextIndex < currentIndex) {


                //gsap.set(visualText[currentIndex], {opacity:0})
                gsap.to(visual[currentIndex], { left: visualWidth, opacity: 0, duration: 0.5, ease: "power1.out" })
                gsap.set(visual[nextIndex], { scale: 1.5, left: -visualWidth, opacity: 0 })
                gsap.set(visualText[nextIndex], { translateY: 100, opacity: 0 })
                gsap.to(visual[nextIndex], {
                    left: 0, opacity: 1, duration: 0.5, ease: "power1.out", onComplete: () => {
                        gsap.to(visual[nextIndex], {
                            scale: 1, duration: 0.5, ease: "power1.out", onComplete: () => {
                                gsap.to(visualText[nextIndex], { translateY: 0, opacity: 1, duration: 0.8, ease: 'power1.out' })

                            }
                        })
                        isSlide = false;
                    }
                })

                currentIndex = nextIndex;


            }
        }



    }



})