import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

import './index.css'
import tvSound from '../../ADConnectCloud/assets/AdConnectHomePageImage/WhatsApp Audio 2024-11-24 at 13.13.15_0edee6ca.mp3'
import avtarImg from '../../assets/avtar.jpg'
import desktopPix from '../../ADConnectCloud/assets/AdConnectHomePageImage/WhatsApp Image 2024-11-24 at 13.13.15_f7c74eb6.jpg'

export const AdConnectTv = () => {

  const navigate = useNavigate()

  useEffect(() => {
    // Play audio once
    const audio = new Audio(tvSound);
    audio.play();

    // Navigate after 5 seconds
    const timeout = setTimeout(() => {
      navigate('/landingPage'); // Replace '/next-page' with your target route
    }, 5000);

    // Cleanup the timeout
    return () => clearTimeout(timeout);
  }, [navigate]);



  return (
    <div className="min-h-screen bg-black relative">
      <div className="absolute top-0 left-0 w-0 h-0 border-l-[200px] md:border-l-[300px] transition-all  border-b-transparent border-b-[200px] md:border-b-[300px] border-l-yellow-400"></div>
      <div className="absolute left-0 top-0 flex flex-col mx-2 md:mx-6">
        <h1 className="text-primary-ADCONNECTRED text-xl md:text-2xl font-bold transition-all">
          AD-Connect
        </h1>
        <div className="avatar mt-2 md:mt-4 transition-all">
          <div className="w-16 md:w-24 rounded transition-all">
            <img src={avtarImg} alt="Avatar" />
          </div>
        </div>
        <h1 className="text-xl text-primary-ADCONNECTRED font-bold ">{'Ritik'}</h1>
      </div>
      <div className="flex flex-col items-center pt-[100px] md:pt-10 transition-all min-h-screen ">
        {/* <h1 className="text-2xl lg:text-6xl  py-[30px] font-lemon text-white mb-0 transition-all animate-bounce  ">
          One TV One World
        </h1> */}
        <h1
          className="text-2xl lg:text-6xl py-[30px] font-lemon text-white mb-0 transition-all animate-bounce 
               relative inline-block"
        >
          <span className="inline-block  animate-scale bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
            One TV One World
          </span>
        </h1>

        <div className="flex justify-center items-center w-[400px] h-[300px] lg:w-[900px] lg:h-[500px] mt-2 lg:mt-0 p-4transition-all">
          <img
            src={desktopPix}
            className="w-[380px] h-[270px] hover:w-[385px] hover:h-[280px] lg:w-[950px] lg:h-[455px] rounded hover:shadow-2xl hover:shadow-black transition-all hover-[w-385] lg:hover:w-[965px] lg:hover:h-[465px]"
            alt="Background"
          />
        </div>

        <div className='py-[20px] px-[50px] ' >
          <h1 className='text-white text-xl md:text-3xl lg:text-5xl font-bold font-lemon animate-scale '>The New Matrix of Connected TV</h1>
        </div>
      </div>
    </div>
  )
}
