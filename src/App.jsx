// import './App.css'
import Header from "./components/Header/Header.jsx"
import Content from "./components/Content/Content.jsx"
import Footer from "./components/Footer/Footer.jsx"
import { MdCloseFullscreen } from "react-icons/md";
import { useEffect, useState } from "react";
import Aos from "aos";
import "aos/dist/aos.css"

function App() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      easeing: "ease-in-out",
    })
  }, [])



  const [showMenu, setShowMenu] = useState(false)

  return (
    <>
      {/* Menu on small screens */}
      {showMenu &&
        <div className="fixed top-0 left-0 w-full h-full p-2 z-50 text-center
        text-white bg-gray-800">
          <button className="bg-white text-black p-1 rounded-xs cursor-pointer my-2"
            onClick={() => { setShowMenu(false) }}>
            <MdCloseFullscreen />
          </button>
          <ul className='flex-col items-center p-2.5'>
            <li className='cursor-pointer my-2.5 text-2xl'>Home</li>
            <li className='cursor-pointer my-2.5 text-2xl'>About</li>
            <li className='cursor-pointer my-2.5 text-2xl'>Services</li>
            <li className='cursor-pointer my-2.5 text-2xl'>Contact</li>
          </ul>
        </div>
      }
      <Header setShowMenu={setShowMenu} />
      <Content />
      <Footer />
    </>
  )
}

export default App
