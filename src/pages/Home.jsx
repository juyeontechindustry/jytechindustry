import "./Home.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroContent from "../components/Home/HeroContent";
import BusinessSection from "../components/Home/BusinessSection";
import JoinFutureSection from "../components/Home/JoinFutureSection";
import EsgSection from "../components/Home/EsgSection";
import InfoSection from "../components/Home/InfoSection";



export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>
        <Header />
        <HeroContent />              
      </section>     
      <BusinessSection />
      <EsgSection />  
      <InfoSection />
      <JoinFutureSection />
      <Footer />
    </>
  );
}
