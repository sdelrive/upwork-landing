import { useContext } from "react";
import { LanguageContext } from "../../App";
import "./MainContent.css";

export default function MainContent() {

  const context = useContext(LanguageContext);

  
  // Handle the case where context might be null
  if (!context) {
    throw new Error('LanguageSelector must be used within a LanguageContext.Provider');
  }
  
  const { language } = context;



  const titleDescription = language == "ESP" ? "Desarrollo de software impulsado por IA: más rápido y más inteligente.": "AI-Powered Software Development: Faster and Smarter."
  
  const description = language == "ESP" ? "Combinamos la experiencia humana con la inteligencia artificial para crear software de alta calidad, de forma más eficiente y a gran escala." : "We combine human expertise with Artificial Intelligence to build high-quality software better and at scale."
  
  return (
    <div className="mainContent">
      <div className="hero__content">
        <div className="hero__text">
          <h1>{titleDescription}</h1>
          <p>
           {description}
          </p>

          <div className="hero__buttons">
            <button className="btn btn--filled">{language == "ESP" ? "Contactanos!" : "Lets talk!"}</button>
            <button className="btn btn--outline">{language == "ESP" ? "Casos éxito con IA" : "AI Success Stories"}</button>
          </div>
        </div>

        <div className="hero__image">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop"
            alt="Office"
          />
          <div className="hero__fade"></div>
        </div>
      </div>
    </div>
  );
}
