import React from "react";
import "./InfoSection.css";

export default function InfoSection() {
  return (
    <section className="info-section">
      <div className="info-card">
        <h3>고객지원</h3>
        <h2>1661-7604</h2>
        <p>고객님의 소중한 의견을<br />귀담아 듣겠습니다</p>
      </div>

      <div className="info-card">
        <h3>ESG경영</h3>
        <p>고객의 만족과 가치창조에<br />최선을 다합니다</p>
      </div>

      <div className="info-card">
        <h3>찾아오시는 길</h3>
        <p>주연기술산업에 오시는 길을<br />안내해드립니다</p>
      </div>
    </section>
  );
}
