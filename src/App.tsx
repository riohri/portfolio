import './App.css'
import Silk from './components/Silk'
import BlurText from "./components/BlurText";
import TextPressure from './components/TextPressure';
import { FloatingNavBar } from './includes/floating-nav'

const handleAnimationComplete = () => {
  console.log('Animation completed!');
};

function MainPage() {
  return (
    <header className="overflow-auto w-screen h-screen">
      <div className="relative w-screen h-screen">
        <Silk
          speed={5}
          scale={1}
          color="#2d2f36ff"
          noiseIntensity={1}
          rotation={0}
        />

        {/* Overlay text above canvas */}
        <div className="absolute inset-0 flex items-center justify-center z-10 flex-col">
          <FloatingNavBar />
          <h1>
            {/* <BlurText
              text="HI, I AM GAURAV"
              delay={500}
              animateBy="words"
              direction="top"
              onAnimationComplete={handleAnimationComplete}
              className="text-4xl mb-8 text-white font-bold"
            /> */}
              <TextPressure
                text="HELLO, I'M GAURAV"
                flex={true}
                alpha={false}
                stroke={false}
                width={true}
                weight={true}
                italic={true}
                textColor="#ffffff"
                strokeColor="#ff0000"
                minFontSize={100}
              />
          </h1>
          <h3>
              <BlurText
              text="Full-time student | aspiring full-stack developer | problem solver 😉"
              delay={100}
              animateBy="words"
              direction="top"
              onAnimationComplete={handleAnimationComplete}
              className="text-1xl mb-8 text-white font-bold uppercase"
            />
          </h3>
        <section className="w-screen">
          
        </section>
        </div>
      </div>
    </header>
  )
}

export default MainPage