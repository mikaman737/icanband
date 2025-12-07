
window.addEventListener("load",()=>{
    // 악기영역
    const instrumentLi=document.querySelectorAll("#instrument_list>li")
    // 베스트밴드영역
    const bestBandTitle=document.querySelectorAll(".bestband_title")
    const bestBandLi=document.querySelectorAll("#bestband_list>li")

    //콘서트영역
    const concertText1=document.querySelector("#concert_text1")
    const concertText2=document.querySelector("#concert_text2")
    const concertText3=document.querySelector("#concert_text3")
    const concertText4=document.querySelector("#concert_text4")
    //서비스영역
    const serviceTitle=document.querySelectorAll(".service_title")
    const serviceLi=document.querySelectorAll("#service_list>li")
    //리뷰영역
    const reviewTitle=document.querySelectorAll(".review_title")
    const reviewLi=document.querySelectorAll("#review_list>li")
    const plusBtn=document.querySelector("#plus_button")

    window.addEventListener("scroll", scrollWindow)

    function scrollWindow(){
        let scrollHeight=window.pageYOffset;
        if(scrollHeight>=100){
            for(i=0; i<instrumentLi.length; i++){
                gsap.to(instrumentLi[i], {opacity:1, delay:0.1*i, duration:0.2, ease:"power1.out"})
            }
        }
        if(scrollHeight>=700){
            gsap.to(bestBandTitle, {translateY:0, opacity:1, duration:0.8, ease:"power1.out"})
        }

        if(scrollHeight>=900){
            for(i=0; i<bestBandLi.length; i++){
                gsap.to(bestBandLi[i], {translateY:0, opacity:1, delay:0.2*i, duration:0.5, ease:"power1.out"})
            }
        }
        if(scrollHeight>=1200){
            gsap.to(concertText1, {translateX:0, opacity:1, duration:0.5, ease:"power1.out"})
        }
        if(scrollHeight>=1300){
            gsap.to(concertText2, {translateX:0, opacity:1, delay:0.2, duration:0.5, ease:"power1.out"})
        }
        if(scrollHeight>=1400){
            gsap.to(concertText3, {translateX:0, opacity:1, delay:0.3, duration:0.5, ease:"power1.out"})  
        }
        if(scrollHeight>=1500){
            gsap.to(concertText4, {translateX:0, opacity:1, delay:0.4, duration:0.5, ease:"power1.out"})
        }
        if(scrollHeight>=2000){
            gsap.to(serviceTitle, {translateY:0, opacity:1, duration:0.8, ease:"power1.out"})
        }
        if(scrollHeight>=2200){
            for(i=0; i<serviceLi.length; i++){
                gsap.to(serviceLi[i], {translateY:0, opacity:1, delay:0.2*i, duration:0.5, ease:"power1.out"})
            }
        }
        if(scrollHeight>=2700){
            gsap.to(reviewTitle, {translateY:0, opacity:1, duration:0.5, ease:"power1.out"})
        }
        if(scrollHeight>=3000){
            for(i=0; i<reviewLi.length; i++){
                gsap.to(reviewLi[i], {translateY:0, opacity:1, delay:0.2*i, duration:0.5, ease:"power1.out"})
            }
            gsap.to(plusBtn, {opacity:1, delay:0.2, duration:0.5, ease:"power1.out"})
        }
    }

})