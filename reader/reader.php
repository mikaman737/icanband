<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/inc/start.html" ?>
<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/inc/header.html" ?>
<link rel="stylesheet" href="/icanband_rwd/reader/css/reader.css">

<div id="contents_wrap">

    <div id="supportmenu_wrap">
    <nav id="supportmenu">
                <ul id="support_list">
                    <li><a href="#"><i class="fa-solid fa-house"></i></a></li>
                    <li><a href="#">지원하기 ▼</a></li>
                    <li>
                        <a href="#">전체지원 ▼</a>
                        <ul class="support_submenu">
                            <li><a href="#">지원분야</a></li>
                            <li><a href="#">내가 만드는 팀</a></li>
                            <li><a href="#">맞춤지원</a></li>
                            <li><a href="#">바로지원</a></li>
                        </ul>
                    </li>
                </ul>
            </nav>
            <nav id="print">
                <ul id="print_list">
                    <li><a href="#"><i class="fa-solid fa-plus"></i></a></li>
                    <li><a href="#"><i class="fa-solid fa-minus"></i></a></li>
                    <li><a href="#"><i class="fa-solid fa-print"></i></a></li>
                </ul>
            </nav>
    </div>
            <!-- 후원영역시작 -->
            <div id="sponsor_wrap">
            <section id="sponsor">
                <!-- 타이틀 -->
                <div id="sponsor_title">
                    <h2 id="sponsor_text_title">지원하기</h2>
                    <p id="sponsor_text_subtitle">우리는 공연이 끝나고도 팀원들과의 합주가 진행됩니다.</p>
                </div>
                <!-- 스탭리스트 -->
                <div id="sponsor_subwrap">
                    <div class="sponsor_info">
                        <p class="sponsor_info_text text1">매 월 약정된 지원금으로 좋은 환경을 제공합니다.</p>
                    </div>
                    <div id="step_wrap">
                        <ul id="step_list">
                            <li>
                                <p class="step_list_title main1">step1</p>
                                <p class="step_list_subtitle main2">분야선택/정보입력</p>
                            </li>
                            <li>
                                <p class="step_list_title ">step2</p>
                                <p class="step_list_subtitle">지원금 납입방법</p>
                            </li>
                            <li>
                                <p class="step_list_title">step3</p>
                                <p class="step_list_subtitle">지원완료</p>
                            </li>
                        </ul>
                    </div>
                </div>
                <!-- 후원종류 -->
                <div id="area_allwrap">
                    <div id="area_wrap">
                        <div class="area_inwrap">
                            <div class="area_title">
                                <p class="area_text_title"><i
                                        class="i_color fa-solid fa-ellipsis-vertical"></i>&nbsp&nbsp&nbsp
                                    지원분야선택</p>
                            </div>
                            <div class="sponsor_info">
                                <p class="sponsor_info_text text2">원하시는 악기의 종류를 모두 선택해주세요.</p>
                            </div>
                        </div>
                        <div id="stacore_wrap">
                            <p id="mikaman_text"><input type="checkbox" name="mikaman"> 국내-아이캔밴드지원</p>
                            <p id="mikaman_input">
                                <select>
                                    <option>30,000</option>
                                    <option>20,000</option>
                                </select> <input type="text" name="money" value="30000">원 =<input type="text"
                                    name="money" value="30000">원
                            </p>
                        </div>
                        <div id="sum_wrap">
                            <p class="area_text_all sum_text">합계</p>
                            <p class="area_text_all sum_text">매월 <span class="area_span_all">20,000</span> 원(정기지원)</p>
                        </div>
                    </div>
                    <div id="info_wrap">
                        <div class="area_inwrap">
                            <div class="area_title">
                                <p class="area_text_title"><i
                                        class="i_color fa-solid fa-ellipsis-vertical"></i>&nbsp&nbsp&nbsp
                                    지원자정보</p>
                            </div>
                            <div class="sponsor_info">
                                <p class="sponsor_info_text text3">모든 사항은 필수 입력입니다.</p>
                            </div>
                        </div>
                        <form name="user_info" id="user_info" method="post" action="">
                            <table id="consult_table">
                                <tr>
                                    <th><label for="user_all">*지원자 구분</label></th>
                                    <td><input type="radio" name="alone">개인 <input type="radio" name="alone">기업 <input
                                            type="radio" name="alone">단체</td>
                                </tr>
                                <tr>
                                    <th><label for="user_id">*성명</label></th>
                                    <td><input type="text" name="id"></p>
                                    </td>
                                </tr>
                                <tr>
                                    <th><label for="user_finish">*국세청 연말정산<br>간소화 서비스 등록여부</label></th>
                                    <td>연말정산 간소화 서비스에서 기부금영수증을 발급하시겠습니까?<br>서비스 미등록 시, 본인확인이 불가하여 추후 기부금영수증 발급에 제한이 있을 수
                                        있습니다.
                                        <input type="radio" name="yesorno">예<input type="radio" name="yesorno">아니오
                                    </td>
                                </tr>
                                <tr>
                                    <th><label for="user_info_number">*주민번호</label></th>
                                    <td><input type="text" name="namevalue"> - <input type="text" name="namevalue"><br>
                                        주민번호 앞
                                        6자리와 뒤자리를 입력해주세요</td>
                                </tr>
                                <tr>
                                    <th><label for="user_phone"></label>* 연락처</th>
                                    <td><input type="text" name="phone" value="010"> - <input type="text" name="phone">
                                        - <input type="text" name="phone"></td>
                                </tr>
                                <tr>
                                    <th><label for="user_adderss">*주소</label></th>
                                    <td><input type="text" name="address"> <br><input type="text" name="address">
                                        &nbsp;&nbsp;&nbsp;<input type="text" name="address" value="상세주소"><br>* 작성해주신 주소로
                                        안내서신 및
                                        기념품 등이 발송 될 수 있습니다.<br>
                                        내용물과 관계없이 모든 우편물 수신을 원치 않으시면 회원전용번호(0000-0000)로 연락 바랍니다.</td>
                                </tr>
                                <tr>
                                    <th><label for="user_email">*이메일</label></th>
                                    <td><input type="text" name="email"> @ <input type="text" name="email">
                                        <select name="user_mail_select" class="select_box">
                                            <option>직접입력</option>
                                            <option>네이버</option>
                                            <option>다음</option>
                                            <option>네이트</option>
                                        </select>
                                    </td>
                                </tr>
                                <tr>
                                    <th><label for="user_selected">*정기아이캔밴드 구독방법</label></th>
                                    <td><input type="radio" name="cc"> 모바일(SMS) <input type="radio" name="cc"> 우편<br>
                                        &nbsp;*
                                        모바일로 소식을 받으시면 우편비가 절감됩니다.<br>
                                        * 후원금액이 5천원 미만인 경우 모바일로 제공됩니다.</td>
                                </tr>
                            </table>
                        </form>
                        <button id="next_btn">다음단계</button>
                    </div>
                </div>
                <!--후원정보-->
            </section>
        </div>
    </div>

</div>
<? include_once $_SERVER["DOCUMENT_ROOT"]."/icanband_rwd/inc/footer.html" ?>




</body>
</html>