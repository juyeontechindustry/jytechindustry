import React, { useState } from "react";
import "./Header.css";

function Header() {
  const [activeMenu, setActiveMenu] = useState(null);

  return (
    <header
      className="header"
      onMouseLeave={() => setActiveMenu(null)} // 헤더에서 마우스 벗어나면 닫기
    >
      <h1 className="header_logo">
        <a href="/">
          <img
            src="src\assets\JY_logo_rm.png"
            alt="로고"
            width={200}
          />
          주연기술산업
        </a>
      </h1>

      <nav className="header_nav">
        <ul className="header_menu">
          <li
            className="header_item"
            onMouseEnter={() => setActiveMenu("intro")}
          >
            <a href="#" className="header_link">회사소개</a>
          </li>

          <li
            className="header_item"
            onMouseEnter={() => setActiveMenu("business")}
          >
            <a href="#" className="header_link">사업소개</a>
          </li>

          <li
            className="header_item"
            onMouseEnter={() => setActiveMenu("promotion")}
          >
            <a href="#" className="header_link">홍보센터</a>
          </li>

          <li
            className="header_item"
            onMouseEnter={() => setActiveMenu("customer")}
          >
            <a href="#" className="header_link">고객센터</a>
          </li>
        </ul>
      </nav>

      {/* ▼ 헤더 하단 전체 폭 드롭다운 컨테이너 */}
      <div className={`dropdown_container ${activeMenu ? "show" : ""}`}>
        {activeMenu === "intro" && (
          <ul className="dropdown_intro">
            <li><a href="#" className="dropdown_link">비전 및 목표</a></li>
          </ul>
        )}
        {activeMenu === "business" && (
          <ul className="dropdown_business">
            <li><a href="/business" className="dropdown_link">사업분야</a></li>
          </ul>
          /* /business/electrical 
          /business/facility
          /business/civil
          /business/architecture
           */
        )}
        {activeMenu === "promotion" && (
          <ul className="dropdown_promotion">
            <li><a href="#" className="dropdown_link">포트폴리오</a></li>
            <li><a href="#" className="dropdown_link">사진</a></li>
            <li><a href="#" className="dropdown_link">뉴스</a></li>
          </ul>
        )}
        {activeMenu === "customer" && (
          <ul className="dropdown_customer">
            <li><a href="/contactpage" className="dropdown_link">문의</a></li>
          </ul>
        )}
      </div>
    </header>
  );
}

export default Header;
