import React from "react";
import "./SustainabilitySection.css";
import bgImg from '../../assets/Sustainability.png';

export default function SustainabilitySection() {
  return (
    <section className="sustainability" 
    style={{
    backgroundImage: `url(${bgImg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}>
      <div className="overlay">
        <div className="title-area">
          <h3>SUSTAINABILITY MANAGEMENT</h3>
          <h2>지속가능경영</h2>
          <p>
            (주)한열종합건설은 진취적인 자세를 위해 변화에 항상 대비하고 유연한 사고방식으로
            <br />
            최우선의 고객만족과 가치를 만들어내는 경영을 지향합니다.
          </p>
        </div>

        <div className="cards">
          <div className="card">
            <img src="https://www.figma.com/api/mcp/asset/ed38df3b-904b-4d51-95da-9b7eef7d3c54" alt="품질경영" />
            <h4>품질경영</h4>
            <ul>
              <li>성과관리 품질경영 시스템 구축</li>
              <li>지속적인 품질관리</li>
              <li>신속한 A/S로 고객만족 최우선</li>
            </ul>
          </div>

          <div className="card">
            <img src="https://www.figma.com/api/mcp/asset/35fcbc6c-5cc7-4de7-894a-e58183dc7e6f" alt="안전경영" />
            <h4>안전경영</h4>
            <ul>
              <li>안전관리시스템 구축</li>
              <li>무재해 경영원칙</li>
              <li>안전교육 활성화</li>
            </ul>
          </div>

          <div className="card">
            <img src="https://www.figma.com/api/mcp/asset/a602c98c-7d6b-41ac-ac69-3a39cdf663a5" alt="환경경영" />
            <h4>환경경영</h4>
            <ul>
              <li>환경경영시스템 구축</li>
              <li>친환경 경영</li>
              <li>환경법규 준수</li>
            </ul>
          </div>

          <div className="card">
            <img src="https://www.figma.com/api/mcp/asset/20557203-ef45-4477-abed-1ae294ea239d" alt="투명경영" />
            <h4>투명경영</h4>
            <ul>
              <li>리스크 관리</li>
              <li>가치 극대화</li>
              <li>효율적 경영</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
