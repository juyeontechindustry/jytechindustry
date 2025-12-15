import "./EsgSection.css";

export default function EsgSection() {
  return (
    <section className="esg-section">
      <div className="esg-overlay">
        <h3>SUSTAINABILITY MANAGEMENT</h3>
        <h2>지속가능경영</h2>
        <p>
          주연기술산업은 진취적인 자세를 위해 변화에 항상 대비하고 유연한 사고방식으로
          <br />
          최우선의 고객만족과 가치를 만들어내는 경영을 지향합니다.
        </p>

        <div className="esg-cards">
          <div className="esg-card">
            <img src="https://www.figma.com/api/mcp/asset/8f7904ce-4edb-496d-b08f-55b3844431bc" alt="품질경영" />
            <h4>품질경영</h4>
            <ul>
              <li>성과관리 품질경영 시스템 구축</li>
              <li>지속적인 품질관리</li>
              <li>신속한 A/S로 고객만족 최우선</li>
            </ul>
          </div>

          <div className="esg-card">
            <img src="https://www.figma.com/api/mcp/asset/2fdbacbc-cd95-4919-8806-6dc268cd8ba7" alt="안전경영" />
            <h4>안전경영</h4>
            <ul>
              <li>안전관리시스템 구축</li>
              <li>무재해 경영원칙</li>
              <li>안전교육 활성화</li>
            </ul>
          </div>

          <div className="esg-card">
            <img src="https://www.figma.com/api/mcp/asset/89ae7f64-17d6-4dd9-b8d6-732c1ef82279" alt="환경경영" />
            <h4>환경경영</h4>
            <ul>
              <li>환경경영시스템 구축</li>
              <li>친환경 경영</li>
              <li>환경법규 준수</li>
            </ul>
          </div>

          <div className="esg-card">
            <img src="https://www.figma.com/api/mcp/asset/9a886746-1526-4075-9f5b-d5d4373d00c8" alt="투명경영" />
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
