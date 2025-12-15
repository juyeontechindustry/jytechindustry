import React from "react";
import "./ServiceSubPage.css";
import Header from "../components/Header";

export default function ServiceSubPage() {
  return (
    <>
      <Header />
      <section className="service-subpage">
        {/* 상단 영역 */}
        <div className="service-top">
          <div className="breadcrumb">
            <span>HOME</span> &gt; <span>SERVICE</span> &gt; <span>사업분야</span>
          </div>
          <h1>사업분야</h1>
          <div className="underline"></div>
        </div>

        {/* 본문 */}
        <div className="service-content">
          <div className="service-text">
            <h2>건축사업</h2>
            <p>
              포시스건설은 창의적인 설계와 품질을 기반으로 한 건축사업을 수행합니다.
              <br />
              오피스, 주거, 상업시설 등 다양한 프로젝트를 성공적으로 완수하며
              고객 만족을 실현합니다.
            </p>
            <ul>
              <li>친환경 건축 설계</li>
              <li>스마트 건설 기술 적용</li>
              <li>안전·품질 관리 시스템 구축</li>
            </ul>
          </div>
          <div className="service-image">
            <img
              src="https://www.figma.com/api/mcp/asset/8b8c2fb9-14ae-4263-9144-b4fb12335a53"
              alt="건축 이미지"
            />
          </div>
        </div>

        {/* 하단 CTA */}
        <div className="service-cta">
          <h3>함께 미래를 만들어갑니다</h3>
          <p>
            케이글로벌넥서스와 함께 지속가능한 건설의 미래를 만들어가세요.
          </p>
          <button className="cta-btn">문의하기</button>
        </div>
      </section>
    </>
  );
}
