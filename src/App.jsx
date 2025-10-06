import { useState } from 'react'
import Navbar from './componennts/Navbar'
import webBackground from './assets/webbackground.jpg'
import image1 from './assets/1.jpg'
import image2 from './assets/2.jpg'
import image3 from './assets/3.jpg'
import image4 from './assets/4.jpg'
import Main from './componennts/Main'
import Card from './componennts/Card'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <div className='h-screen w-full overflow-hidden'>
        <img className='w-full h-screen object-cover' src={webBackground} alt="backgroundImage" />
      </div>
      <Main />
      <div className='grid grid-cols-3 gap-4 mb-10'>
        <Card img={image1} h1={'Code. Create. Conquer.'} p={'Every great idea starts with a single line of code. Turn your logic into creativity and build something that inspires.'}/>
        <Card img={image2} h1={'Think in Logic, Build in Code'} p={'Coding is more than syntax — it’s the art of problem-solving and transforming thoughts into digital solutions.'}/>
        <Card img={webBackground} h1={'Debug Your Limits'} p={'Every bug is a lesson. Keep improving, keep building, and watch your skills evolve with every challenge.'}/>
        <Card img={image3} h1={'From Idea to Innovation'} p={'Coding bridges imagination and reality — turning your concepts into apps, websites, and smart solutions.'}/>
        <Card img={webBackground} h1={'Logic is Your Superpower'} p={'A programmer doesn’t guess — they solve. Use logic to bring clarity to chaos and order to creativity.'}/>
        <Card img={image4} h1={'Design. Develop. Deploy.'} p={'Master the process from concept to code. Each phase brings you closer to perfection in your craft.'}/>
      </div>
    </>
  )
}

export default App
