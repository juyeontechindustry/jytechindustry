import "./BusinessSection.css";

//images
import civilImg from "../../assets/Civil.jpg";             // 토목
import architectureImg from "../../assets/architecture.jpg"; // 건축
import facilityImg from "../../assets/facility.jpg";       // 설비
import electricImg from "../../assets/electric.jpg";       // 전기
import smartcityImg from "../../assets/AI-smart-city.png";     // (예비)스마트시티·AIoT 융합사업

export default function BusinessSection() {
  return (
    <section className="business">
      {/* 상단 배너 */}
      <div className="business-overlay">
        <div className="business-title">
          <h2>사업소개</h2>
          <p>BUSINESS AREA</p>
        </div>
      </div>

      {/* 카드 영역 */}
      <div className="business-cards">
        <div className="card">
          <img
            src={architectureImg}
            alt="건축사업"
          />
          <div className="card-text">
            <h3>건축사업</h3>
            <p>고객 중심의 설계와 시공으로 공간의 가치를 실현합니다.</p>
          </div>
        </div>

        <div className="card">
          <img
            src={civilImg}
            alt="토목사업"
          />
          <div className="card-text">
            <h3>토목사업</h3>
            <p>안전하고 지속 가능한 인프라를 구축하여 도시의 기반을 만듭니다.</p>
          </div>
        </div>

        <div className="card">
          <img
            src={facilityImg}
            alt="설비사업"
          />
          <div className="card-text">
            <h3>설비사업</h3>
            <p>효율적이고 친환경적인 설비 시스템을 제공합니다.</p>
          </div>
        </div>

        <div className="card">
          <img
            src={electricImg}
            alt="전기사업"
          />
          <div className="card-text">
            <h3>전기사업</h3>
            <p>정확하고 안정적인 전력 인프라를 구축하여 신뢰를 이어갑니다.</p>
          </div>
        </div>

        <div className="card">
          <img
            src={smartcityImg}
            alt="스마트시티IOT사업"
          />
          <div className="card-text">
            <h3>스마트시티IOT사업</h3>
            <p>건설과 IOT를 융합하여 미래 환경건설을 선도합니다.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
