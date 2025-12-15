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
              <strong>사무실</strong> 경기도 김포시 고촌읍 고송로 20, 2층 10호 &nbsp;
              <strong>TEL</strong> 010-2271-3651
            </p>
            <p>
              <strong>EMAIL</strong> juyeontechindustry@gmail.com
            </p>
            <p>COPYRIGHT ⓒ JUYEON TECH INDUSTRY CO., LTD. ALL RIGHTS RESERVED.</p>
          </div>
        </div>

      </div>
    </footer>
  );
}
