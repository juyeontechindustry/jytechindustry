import bgImage from "../../assets/modern-glass-architecture.jpg"
import Header from "../Header.jsx"
import "./SubPageBanner.css"

const SubPageBanner = ({title,area}) => {
    return(
        <div
        className="subpage-hero"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="subpage-overlay"></div>
        <Header />  
        <div className="banner-content">
          <div className="breadcrumb">
            <span>HOME</span> &gt; <span>{area}</span> &gt; <span>{title}</span>
          </div>
          <h1>{title}</h1>
          <div className="underline"></div>
        </div>
    </div>
    );
}

export default SubPageBanner;