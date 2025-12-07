<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/inc/start.html" ?>
<link rel="stylesheet" href="/icanband_rwd/css/main.css">
<script src="/icanband_rwd/js/slide_visual.js"></script>
<script src="/icanband_rwd/js/slide_contents.js"></script>
<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/inc/header.html" ?>
<!-- 비쥬얼영역시작 -->
   <div id="visual_wrap">
      <ul id="visual_list">
         <li>
            <section class="visual">
               <div class="visual_text">
                  <h2 class="visual_title">친구야, 우리 밴드할래?</h2>
                  <p class="visual_subtitle">아이캔밴드에서는 다양한 사람들과 합주하며 
                  몰랐던 나의 재능을 찾을 수 있습니다.</p>
               </div>
            </section>
         </li> 
         
            <li>
            <section class="visual">
               <div class="visual_text">
                  <h2 class="visual_title">멋있는 나의 공연<br></h2>
                  <p class="visual_subtitle">아이캔밴드에서는 다양한 사람들과 합주하며 
                  몰랐던 나의 재능을 찾을 수 있습니다.</p>
               </div>
            </section>
            </li>

            <li>
            <section class="visual">
               <div class="visual_text">
                  <h2 class="visual_title">색다른 경험과 추억</h2>
                  <p class="visual_subtitle">아이캔밴드에서는 다양한 사람들과 합주하며 
                  몰랐던 나의 재능을 찾을 수 있습니다.</p>
               </div>
            </section>
         </li> 
      </ul>
      <button id="left_btn"><i class="fa-solid fa-chevron-left fa-2x"></i></button>
      <button id="right_btn"><i class="fa-solid fa-chevron-right fa-2x"></i></button>
      <div id="dot_wrap">
         <ul id="dot_list">
            <li class="selected"></li>
            <li></li>
            <li></li>
         </ul>
      </div>
   </div>

<!-- 비쥬얼영역끝 -->

<!-- 콘텐츠영역시작 -->

<!-- 악기영역시작 -->

<div id="contents_wrap">
    <div id="instrument_wrap">
        <section id="instrument">
            <h2 class="hidden">악기영역</h2>
            <ul id="instrument_list">
                <li>
                    <a href="/icanband_rwd/instrument/guitar.php" target="_blank">
                    <img src="/icanband_rwd/images/contents_position/Guitar.png" alt="기타"></a>
                    <p class="instrument_title">(Guitar)</p>
                    <p class="instrument_subtitle">기타</p>
                </li>

                <li>
                    <a href="/icanband_rwd/instrument/guitar.php" target="_blank">
                    <img src="/icanband_rwd/images/contents_position/Drum.png" alt="드럼"></a>
                    <p class="instrument_title">(Drum)</p>
                    <p class="instrument_subtitle">드럼</p>
                </li>

                <li>
                    <a href="/icanband_rwd/instrument/guitar.php" target="_blank">
                    <img src="/icanband_rwd/images/contents_position/Vocal.png" alt="보컬"></a>
                    <p class="instrument_title">(Vocal)</p>
                    <p class="instrument_subtitle">보컬</p>
                </li>

                <li>
                    <a href="/icanband_rwd/instrument/guitar.php" target="_blank">
                    <img src="/icanband_rwd/images/contents_position/Midi.png" alt="미디"></a>
                    <p class="instrument_title">(Midi)</p>
                    <p class="instrument_subtitle">미디</p>
                </li>

                <li>
                    <a href="/icanband_rwd/instrument/guitar.php" target="_blank">
                    <img src="/icanband_rwd/images/contents_position/Windinst.png" alt="관악기"></a>
                    <p class="instrument_title">(Windinst)</p>
                    <p class="instrument_subtitle">관악기</p>
                </li>

                <li>
                    <a href="/icanband_rwd/instrument/guitar.php" target="_blank">
                    <img src="/icanband_rwd/images/contents_position/Piano.png" alt="피아노"></a>
                    <p class="instrument_title">(Piano)</p>
                    <p class="instrument_subtitle">피아노</p>
                </li>
            </ul>
        </section>
    </div>

<!-- 악기영역끝 -->
<!-- 인기밴드영역시작 -->

    <div id="bestband_wrap">
        <div id="bestband">
            <div class="bestband_title">
                <p class="bestband_text">많은 이들의 마음을 사로잡은</p>
                <h2 class="bestband_subtext">인기밴드</h2>
            </div>
            <ul id="bestband_list">
                <li>
                    <img src="/icanband_rwd/images/contents_best/best_1.jpg" alt="인기밴드1">
                    <p class="bestband_member_text">인크루드</p>
                    <p class="bestband_member_subtext">4인 혼성으로 구성된<br>
                        아카펠라 그룹 인크루드입니다.<br>
                        아이캔밴드 안에서 만나 현재 해외에서도<br>
                        다양한 공연 활동을 하고있습니다.</p>         
                </li>

                <li>
                    <img src="/icanband_rwd/images/contents_best/best_2.jpg" alt="인기밴드1">
                    <p class="bestband_member_text">포지션</p>
                    <p class="bestband_member_subtext">4인 혼성으로 구성된<br>
                        아카펠라 그룹 인크루드입니다.<br>
                        아이캔밴드 안에서 만나 현재 해외에서도<br>
                        다양한 공연 활동을 하고있습니다.</p>         
                </li>

                <li>
                    <img src="/icanband_rwd/images/contents_best/best_3.jpg" alt="인기밴드1">
                    <p class="bestband_member_text">플랙스</p>
                    <p class="bestband_member_subtext">4인 혼성으로 구성된<br>
                        아카펠라 그룹 인크루드입니다.<br>
                        아이캔밴드 안에서 만나 현재 해외에서도<br>
                        다양한 공연 활동을 하고있습니다.</p>         
                </li>
            </ul>
</div>
    </div>
<!-- 인기밴드영역끝 -->

<!-- 콘서트영역시작 -->
   <div id="concert_wrap">
      <section id="concert">
               <div id="concert_text_wrap">
                  <div id="concert_text1">
                     <p class="concert_text_title">누구나 할 수 있는 밴드</p>
                     <h2 class="concert_text_subtitle">아이캔밴드 연말공연</h2>
                  </div>

                  <div id="concert_text2">
                     <p class="concert_text_date">2023</p>
                  </div>

                  <div id="concert_text3">
                     <p class="concert_text_text"> 아이캔밴드와 함께한</p>
                     <p class="concert_text_text2">공연에 참가하는 7팀 모두
                     각각의 개성이<br> 녹아 들어있는 프로젝트 공연입니다.</p>
                  </div>

                  <div id="concert_text4">
                     <p class="concert_text_text concert_text_text3">아이캔밴드만의 특별한 게스트</p>
                     <p class="concert_text_text2">아이캔밴드에서 초청한 특별한 게스트의
                     <br>멋있는 공연을 볼 수 있는 기회 </p>
                  </div>          
               </div>

               <div id="concert_image_wrap">
                <embed width="1920" height="1080" src="https://www.youtube.com/embed/-ZvsGmYKhcU?autoplay=1&mute=1&controls=0&rel=0" title="Coldplay - Viva La Vida (Live In São Paulo)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen>
                <button id="view_btn"><a href="/icanband_rwd/concert/concert.php">보러가기</a></button>
                </div>
        </section>
   </div>
<!-- 콘서트영역끝 -->

<!-- 서비스영역시작 -->
    <div id="service_wrap">
        <section id="service">
            <div class="service_title">
                <p class="bestband_text service_text">아이캔밴드만의 서비스</p>
                <h2 class="bestband_subtext service_subtext">서비스소개</h2>
            </div>
            
            <ul id="service_list">
                <li>
                    <img src="/icanband_rwd/images/contents_service/service_list_1.png" alt="곡선정">
                    <p class="service_text">곡 선정</p>
                    <p class="service_subtext">프로젝트 공연 주제안에서 
                        팀원들과 자유롭게 곡 선정이 가능합니다.</p>
                </li> 

                <li>
                    <img src="/icanband_rwd/images/contents_service/service_list_2.png" alt="인기밴드선정">
                    <p class="service_text">인기밴드 선정</p>
                    <p class="service_subtext">프로젝트 공연이 끝나면 
                    아이캔밴드 내에서 인기투표가 진행됩니다.</p>
                </li> 

                <li>
                    <img src="/icanband_rwd/images/contents_service/service_list_3.png" alt="밴드형 맞춤레슨">
                    <p class="service_text">밴드형 맞춤레슨 (선택사항)</p>
                    <p class="service_subtext">레슨이 필요한 팀원에게 
                    레슨 서비스를 제공합니다.</p>
                </li> 

                <li>
                    <img src="/icanband_rwd/images/contents_service/service_list_4.png" alt="밴드리더선정">
                    <p class="service_text">밴드리더선정</p>
                    <p class="service_subtext">원활한 밴드활동을 위해서
                    팀원 내에서 밴드리더를 정합니다.</p>
                </li> 

                <li>
                    <img src="/icanband_rwd/images/contents_service/service_list_5.png" alt="연습환경">
                    <p class="service_text">연습환경</p>
                    <p class="service_subtext">프로젝트 공연을 준비하는 밴드에게는
                    아이캔밴드 아지트 연습실을 제공합니다.</p>
                </li> 

                <li>
                    <img src="/icanband_rwd/images/contents_service/service_list_6.png" alt="악기 대여">
                    <p class="service_text">악기 대여</p>
                    <p class="service_subtext">합주나 공연시에 필요한 악기는
                    아이캔밴드에서 대여해드립니다.</p>
                </li> 
            </ul>
        </section>
    </div>
<!-- 서비스영역끝 -->  

<!-- 리뷰영역시작 -->
    <div id="review_wrap">
        <section id="review">
            <div class="review_title">
                <p class="bestband_text">아이캔밴드 생생한 후기</p>
                <h2 class="bestband_subtext">리뷰</h2>
            </div>
            <ul id="review_list">
                <li>
                    <p class="review_image">
                        <img src="/icanband_rwd/images/contents_review/review_1.jpg" alt="리뷰1"></p>
                    <p class="review_date">JANUARY 30, 2020</p>
                    <p class="review_text">아이캔밴드 1</p>
                    <p class="review_subtext">2인조 혼성 듀오로 활동하는 인디밴드 '올옷(ALLOT)'은 포크, 재즈, 락 등
                    다양한 음악을 연주하는 팀으로 2020년 8월 첫 번째 정규앨범 꿈을 꾸다를
                    발매하고 공연, 음반 발매, 컨텐츠 제작 등을 이어가고 있습니다.</p>      
                </li>
                <li>
                    <p class="review_image">
                        <img src="/icanband_rwd/images/contents_review/review_2.jpg" alt="리뷰2"></p>
                    <p class="review_date">JANUARY 30, 2020</p>
                    <p class="review_text">아이캔밴드 2</p>
                    <p class="review_subtext">2인조 혼성 듀오로 활동하는 인디밴드 '올옷(ALLOT)'은 포크, 재즈, 락 등
                    다양한 음악을 연주하는 팀으로 2020년 8월 첫 번째 정규앨범 꿈을 꾸다를
                    발매하고 공연, 음반 발매, 컨텐츠 제작 등을 이어가고 있습니다.</p> 
                </li>
                <li>
                    <p class="review_image"><img src="/icanband_rwd/images/contents_review/review_3.jpg" alt="리뷰3"></p>
                    <p class="review_date">JANUARY 30, 2020</p>
                    <p class="review_text">아이캔밴드 3</p>
                    <p class="review_subtext">2인조 혼성 듀오로 활동하는 인디밴드 '올옷(ALLOT)'은 포크, 재즈, 락 등
                    다양한 음악을 연주하는 팀으로 2020년 8월 첫 번째 정규앨범 꿈을 꾸다를
                    발매하고 공연, 음반 발매, 컨텐츠 제작 등을 이어가고 있습니다.</p>
                </li>
            </ul>
            <button id="plus_button">READ MORE</button>
</div>
    </div>
<!-- 리뷰영역끝 -->
</div>
<!-- 콘텐츠영역끝 -->

<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/inc/footer.html" ?>

</body>
</html>