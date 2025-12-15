import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* 왼쪽 영역 */}
        <div className="footer-left">
          {/* 상단 링크 */}
          <div className="footer-links">
            <a href="#">개인정보처리방침</a>
            <span>|</span>
            <a href="#">이용약관</a>
            <span>|</span>
            <a href="#">고객문의</a>
          </div>

          {/* 회사 정보 */}
          <div className="footer-info">
            <p>
              <strong>본사</strong> 경기도 남양주시 별내중앙로 00, 000호 &nbsp;
              <strong>TEL</strong> 031-000-0000
            </p>
            <p>
              <strong>서울사무소</strong> 서울특별시 강남구 테헤란로 00, 000빌딩 0층 &nbsp;
              <strong>TEL</strong> 02-000-0000 &nbsp;
              <strong>FAX</strong> 02-000-0000
            </p>
            <p>
              <strong>EMAIL</strong> contact@jooyeontech.co.kr
            </p>
            <p>COPYRIGHT ⓒ JOOYEON TECH INDUSTRY CO., LTD. ALL RIGHTS RESERVED.</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
