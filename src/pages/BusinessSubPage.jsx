import React from "react";
import "./BusinessSubPage.css";
import Header from "../components/Header";
import SubPageBanner from "../components/Sub/SubPageBanner";
import Footer from "../components/Footer"
import DirecButton from "../components/Sub/DirecButton";
import { useState } from "react";

//images
import modernGlass from "../assets/modern-glass-architecture.jpg";
import civilImg from "../assets/Civil.jpg";             // 토목
import architectureImg from "../assets/architecture.jpg"; // 건축
import facilityImg from "../assets/facility.jpg";       // 설비
import electricImg from "../assets/electric.jpg";       // 전기
import smartcityImg from "../assets/AI-smart-city.png";     // (예비)스마트시티·AIoT 융합사업

export default function BusinessSubPage() {
   // 카드 데이터
  const cards = [
    {
      id: 1,
      category: "CIVIL ENGINEERING",
      title: "토목",
      description: "견고한 기술력과 경험으로 국가 기반시설의 미래를 만듭니다.",
      image: civilImg,
    },
    {
      id: 2,
      category: "ARCHITECTURE",
      title: "건축",
      description: "안전을 우선시하는 혁신적인 건설, \n 주연기술산업이 앞장서겠습니다.",
      image: architectureImg,
    },
    {
      id: 3,
      category: "FACILITY",
      title: "설비",
      description: "최적의 시스템 설계로 효율성과 안전성을 동시에 실현합니다.",
      image: facilityImg,
    },
    {
      id: 4,
      category: "ELECTRICAL",
      title: "전기",
      description: "스마트한 에너지 관리로 지속가능한 미래를 만들어갑니다.",
      image: electricImg,
    },
    {
      id: 5,
      category: "SMARTCITY·AIoT",
      title: "스마트시티·AIoT 융합사업",
      description: "AIoT 기반 기술로 도시의 효율과 편의성을 극대화합니다.",
      image: smartcityImg,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const currentCard = cards[currentIndex];
  
  return (
    <>  
    <SubPageBanner title="사업분야" area="BUSINESS AREAS"/>
    <main className="business-subpage">      
      <div className="business-main">
        <DirecButton direction="left" onClick={handlePrev} />
        <div className="business-card">
          <div className="businesscard-image-area">
            <img src={currentCard.image} alt={currentCard.title} />
          </div>

          <div className="text-area">
            <span className="category">{currentCard.category}</span>
            <h2>{currentCard.title}</h2>
            <p>
              {currentCard.description}
              
            </p>

            <button className="portfolio-btn">
              PORTFOLIO
              <span className="arrow">→</span>
            </button>
          </div>
        </div>
        <DirecButton direction="right" onClick={handleNext} />
      </div>

      <div className="business-bottom">
        <span className="page-indicator">
          <strong>{String(currentIndex + 1).padStart(2, "0")}</strong> /{" "}
            {String(cards.length).padStart(2, "0")}
        </span>
        <div className="progress-bar">
          <div
              className="progress"
              style={{
                width: `${((currentIndex + 1) / cards.length) * 100}%`,
              }}
            ></div>
        </div>
      </div>
    </main>
    <Footer/>
    </>
  );
}
