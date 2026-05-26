import { useRef } from "react"
import doswiadczenie_img from './assets/zstpulawy.jpg'
import technologia_img from './assets/technologia.jpg'
import zainteresowania_img from './assets/zainteresowania.jpg'

function App() {
  const slider = useRef(null)

  const next = ()=>{
    const karta = slider.current.querySelector(".karta")
    slider.current.scrollBy({
      left: karta.offsetWidth,
      behavior: "smooth"
    })
  }

  const prev = ()=>{
    const karta = slider.current.querySelector(".karta")
    slider.current.scrollBy({
      left: -karta.offsetWidth,
      behavior: "smooth"
    })
  }

  return (
    <div className="bg-blue-100 min-h-screen flex flex-col">
      <header className="bg-linear-to-t from-blue-700 to-blue-500 text-center p-4">
        <h1 className="text-white font-bold text-4xl">Tomasz Kuk</h1>
        <h2 className="text-blue-200 font-bold text-xl">Rozwijający się programista</h2>
      </header>

      <div className="relative flex-1 flex">
        <button onClick={prev} className="slider-button left-0">
          &lt;
        </button>
        <button onClick={next} className="slider-button right-0">
          &gt;
        </button>

        <div ref={slider} className="flex flex-1 overflow-x-hidden snap-x snap-mandatory">
          <section className="karta section-doswiadczenie">
            <h1>Doświadczenie</h1>
            <div className="opis">
              <img className="border-green-700" src={doswiadczenie_img} alt="zdjęcie ZST Puławy" />
              <p>
                Uczę się w Zespole Szkół Technicznych im. Marii Curie-Skłodowskiej w Puławach na profilu technika programisty. W szkole poznaje podstawy programowania, tworzenia aplikacji webowych oraz zasady pracy zespołowej w projektach IT.
              </p>
            </div>
          </section>

          <section className="karta section-technologie">
            <h1>Technologie</h1>
            <div className="opis">
              <img className="border-blue-700" src={technologia_img} alt="zdjęcie serwerowni" />
              <p>
                Z front-endu znam HTML, CSS i JavaScript. Uczę się obecnie Tailwind CSS oraz React. Poza webem znam podstawy C++, Pythona i C#. Na co dzień używam Linuxa jako głównego systemu operacyjnego.
              </p>
            </div>
          </section>

          <section className="karta section-zainteresowania">
            <h1>Zainteresowania</h1>
            <div className="opis">
              <img className="border-amber-700" src={zainteresowania_img} alt="zdjęcie słuchawek" />
              <p>
                Interesuję się technologią i nowinkami ze świata IT. W wolnym czasie gram w gry komputerowe i słucham muzyki. Lubię też uczyć się nowych rzeczy — głównie programowania, ale nie tylko.
              </p>
            </div>
          </section>
        </div>
      </div>

      <footer className="bg-linear-to-t from-blue-700 to-blue-500 text-center p-8 mt-auto">
        <h1 className="text-blue-200 font-bold text-4xl"><a href="https://github.com/tomasz9237">Github</a> | <a href="mailto:tomasz9237@gmail.com">Email</a></h1>
      </footer>
    </div>
  )
}

export default App