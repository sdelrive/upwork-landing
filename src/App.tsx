
import { createContext, useState } from 'react';
import './App.css'
import LanguageSelector from './Components/LanguagueSelector/LanguageSelector'
import MainContent from './Components/MainContent/MainContent'
import WakapiLogoSvg from './Components/WakapiLogo/WakapiLogo'






type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
};

export const LanguageContext = createContext<LanguageContextType | null>(null);


function App() {

  const [language, setLanguage] = useState<string>('EN')

  return (

    <LanguageContext.Provider value={{ language, setLanguage }}>

        <div className='home'>
            <div className='home-header'>
                <div className='home-wakapi-logo'>
                  <WakapiLogoSvg height={90} className='wakapi-logo' />
                </div>
                <div className='home-pages'>
                  <div className='home-pages-select home-pages-select-about-us'>
                    { 
                      language == 'ESP' ? 'Acerca de nosotros' : 'About us'
                    }
                  </div>

                  <div className='home-pages-select home-pages-select-services'>
                      { 
                      language == 'ESP' ? 'Servicios' : 'Services'
                    }
                  </div>

                  <div className='home-pages-select home-pages-select-technologies'>
                      { 
                      language == 'ESP' ? 'Tecnologias' : 'Technologies'
                    }
                  </div>
                  <div className='home-pages-select home-pages-select-clients'>
                      { 
                      language == 'ESP' ? 'Clientes' : 'Clients'
                    }
                  </div>

                  <div className='home-pages-select home-pages-select-joinus'>
                      { 
                      language == 'ESP' ? 'Unite!' : 'Join us!'
                    }
                  </div>
                  <div className='home-pages-select home-pages-select-news'>
                      { 
                      language == 'ESP' ? 'Noticias' : 'News'
                    }
                  </div>
                </div>

                <div className='home-lets-talk'>

                  <button>
                    { 
                      language == 'ESP' ? 'Contactanos!' : 'Lets talk!'
                    }

                  </button>
                </div>

                <div className='home-select-language'>
                  <LanguageSelector />
                </div>

            </div>
            
            <main className='home-main-content'>

            <MainContent/>
            </main>
        </div>
    </LanguageContext.Provider>

  )
}

export default App
