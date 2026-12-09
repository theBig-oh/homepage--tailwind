import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.scss'
import Header from './components/header';
import About from './components/about';
import Work from './components/work';
import Projects from './components/projects';
import Contact from './components/contact';
import Footer from './components/footer';

function App() {

  return (
    <div className='body-container flex flex-row flex-wrap relative'>

        <Header />
        <div aria-hidden='true' className='h-[80vh] w-full' /> 
      
        <About />
        <Work />
        <Projects />
        <Contact />

        <Footer />

    </div>
  )
}

export default App
