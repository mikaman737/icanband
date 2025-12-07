<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/mobile/inc/start.html" ?>

<link rel="stylesheet" href="/icanband_rwd/mobile/css/main.css">
<script>
    document.addEventListener("DOMContentLoaded", ()=>{

      
        new Swiper(".swiper_visual", {});

        let SwiperInfo=new Swiper(".mySwiper", {
            slidesPerView: 3,
            spaceBetween: 30,
            pagination: {
            el: ".swiper-pagination",
            clickable: true,
            },
        });

    })
      
</script>

<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/mobile/inc/header.html" ?>
<script src="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.js"></script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper/swiper-bundle.min.css"/>

<!-- 비쥬얼영역시작 -->
    <section id="visual" class="swiper swiper_visual">
        <ul id="visual_list" class="swiper-wrapper">
            <li class="swiper-slide"><h2 class="visual_text_title">친구야,<br>우리 밴드할래?</h2></li>
            <li class="swiper-slide"><h2 class="visual_text_title">아이캔밴드<br>버스킹</h2></li>
            <li class="swiper-slide"><h2 class="visual_text_title">아이캔밴드와<br>함께한 경험</h2></li>
        </ul>
    </section>
<!-- 비쥬얼영역끝 -->

<!-- 콘텐츠, 악기영역시작 -->
   <main>
      <section id="instrument">
         <h2 class="hidden">아이캔밴드 악기영역</h2>
         <ul id="instrument_list">
            <li>
               <a href="/icanband_rwd/mobile/guitar/guitar.php" target="_blank"><img src="/icanband_rwd/mobile/images/instrument/guitar_01.png" alt="기타"></a>
               <p class="instrument_text">기타</p>
            </li>
            <li>
               <a href="/icanband_rwd/mobile/guitar/guitar.php" target="_blank"><img src="/icanband_rwd/mobile/images/instrument/bass_04.png" alt="베이스"></a>
               <p class="instrument_text">베이스</p>
            </li>
            <li>
               <a href="/icanband_rwd/mobile/guitar/guitar.php"><img src="/icanband_rwd/mobile/images/instrument/drum_02.png" alt="드럼"></a>
               <p class="instrument_text">드럼</p>
            </li>
            <li>
               <a href="/icanband_rwd/mobile/guitar/guitar.php"><img src="/icanband_rwd/mobile/images/instrument/piano_05.png" alt="건반"></a>
               <p class="instrument_text">건반</p>
            </li>
            <li>
               <a href="/icanband_rwd/mobile/guitar/guitar.php"><img src="/icanband_rwd/mobile/images/instrument/vocal_03.png" alt="보컬"></a>
               <p class="instrument_text">보컬</p>
            </li>
         </ul>
      </section>
   <!-- 악기영역끝 -->

   <!-- 콘서트영역시작 -->
      <section id="concert">
         <div id="concert_text">
            <h2 class="concert_text_title">아이캔밴드 연말공연</h2>
            <p class="concert_text_subtitle">2022</p>
         </div>
      </section>
   <!-- 콘서트영역끝 -->

   <!--서비스영역시작-->
      <section id="service">
         <div id="service_text">
            <h2 class="service_text_title" ><a href="/icanband_rwd/mobile/service/service.php">아이캔밴드 서비스소개</a></h2>
         </div>
         <ul id="service_list">
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
            <li></li>
         </ul>
      </section>
   <!-- 서비스영역끝-->

   <!-- 인기밴드영역시작 -->
      <section id="bestband">
         <div id="bestband_text">
            <h2 class="bestband_text_title">참가자들이 직접 선택한,<br><span class="busking_sub">이 달의 인기밴드</span></h2>
         </div>
         <div id="bestband_list_all" class="swiper mySwiper">
         <ul id="bestband_list" class="swiper-wrapper">
            <li class="swiper-slide"><a href="#"><p class="bestband_image"><img src="/icanband_rwd/mobile/images/bestband/Rectangle4.png" alt="인기밴드1"><p2 class=best_num1>바탕화면</p></p></a></li>
            <li class="swiper-slide"><a href="#"><p class="bestband_image"><img src="/icanband_rwd/mobile/images/bestband/Rectangle5.png" alt="인기밴드2"><p2 class=best_num1>씨에스에스</p></p></a></li>
            <li class="swiper-slide"><a href="#"><p class="bestband_image"><img src="/icanband_rwd/mobile/images/bestband/Rectangle6.png" alt="인기밴드3"><p2 class=best_num1>포지션</p></p></a></li>
            <li class="swiper-slide"><a href="#"><p class="bestband_image"><img src="/icanband_rwd/mobile/images/bestband/Rectangle1.jpg" alt="인기밴드3"><p2 class=best_num1>인덱스</p</p></a></li>
            <li class="swiper-slide"><a href="#"><p class="bestband_image"><img src="/icanband_rwd/mobile/images/bestband/Rectangle2.jpg" alt="인기밴드3"><p2 class=best_num1>인터렉션</p></p></a></li>
            <li class="swiper-slide"><a href="#"><p class="bestband_image"><img src="/icanband_rwd/mobile/images/bestband/Rectangle3.jpg" alt="인기밴드3"><p2 class=best_num1>스와이퍼</p></p></a></li>
         </ul>
         </div>
         <div id="bestband_text_info">
            <p class="bestband_text_info1"><i class="fa-solid fa-medal fa-2x"></i><br>TOP 1</p>
            <p class="bestband_text_info2">씨에스에스</p>
         </div>
         <button id="bestband_more">
            이 달의 밴드 모아보기
         </button>
      </section>
   <!-- 인기밴드영역끝 -->

   <!-- 버스킹영역시작 -->
      <section id="busking">
         <div id="busking_text">
            <h2 class="busking_text_text"><span class="busking_sub">버스킹</span> 정보</h2>
         </div>
         <div id="busking_list_all" class="swiper mySwiper">
         <ul id="busking_list" class="swiper-wrapper">
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/busking/Rectangle1.jpg" alt="버스킹"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/busking/Rectangle2.jpg" alt="버스킹"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/busking/Rectangle3.jpg" alt="버스킹"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/busking/Rectangle4.jpg" alt="버스킹"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/busking/Rectangle5.jpg" alt="버스킹"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/busking/Rectangle6.jpg" alt="버스킹"></a></li>
         </ul>
         </div>
      </section>
   <!-- 버스킹영역끝 -->


   
   <!-- 리뷰영역시작 -->
      <section id="review">
         <div id="review_text">
            <h2 class="busking_text_text"><span class="busking_sub">아이캔밴드</span>에서 만난 사람들</h2>
         </div>
         <div id="review_list_all" class="swiper mySwiper">
         <ul id="review_list" class="swiper-wrapper">
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/review/review_4.jpg" alt="리뷰1"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/review/review_5.jpg" alt="리뷰2"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/review/review_6.jpg" alt="리뷰3"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/review/review_1.jpg" alt="리뷰3"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/review/review_2.jpg" alt="리뷰3"></a></li>
            <li class="swiper-slide"><a href="#"><img src="/icanband_rwd/mobile/images/review/review_3.jpg" alt="리뷰3"></a></li>
         </ul>
        </div>
      </section>
   <!-- 리뷰영역끝 -->
   </main>
<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/mobile/inc/footer.html" ?>

</body>
</html>