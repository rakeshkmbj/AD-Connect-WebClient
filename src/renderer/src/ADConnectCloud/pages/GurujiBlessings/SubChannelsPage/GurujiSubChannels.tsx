import gurujiPic from '../../../assets/guruji/GurujiBannerImage/BigPicOfGuruji.jpg'
import ReactPlayer from 'react-player'
import promoVideo from '../../../assets/guruji/GurujiVedios/WhatsApp Video 2024-11-25 at 15.09.48_c6a45b92.mp4'
import { LatestVediosofGuruji } from '@renderer/ADConnectCloud/Component/productLine/Spritual/LatestVedioOfGuruji'

export const GurujiSubChannels = () => {
  return (
    <div className="flex flex-col  overflow-hidden ">
      <div className="relative flex flex-col items-center w-full h-[70%] bg-gradient-to-b from-yellow-50 to-yellow-100">
        {/* Guruji Banner Image */}
        <div className="w-full max-w-5xl mt-6 shadow-lg rounded-lg overflow-hidden">
          <img
            src={gurujiPic}
            alt="Guruji_Banner"
            className="w-full h-auto object-cover rounded-lg"
          />
        </div>

        {/* Video Section */}

        {/* Local Promo Video */}
        <div className="absolute bottom-[50px] right-[30px] w-[300px] h-auto overflow-hidden rounded-lg shadow-lg border-l-[2px] border-r-[2px] border-black shadow-black">
          <ReactPlayer
            url={promoVideo}
            controls
            width="100%"
            height="100%"
            className=""
            loop
            muted
            playing
          />
        </div>

        {/* Title Section */}
        <div className="text-center mt-10 px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 font-serif">
            Guruji's Blessings
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 leading-relaxed">
            "Under the divine blessings of Guruji, let us walk the path of wisdom, love, and
            enlightenment. Feel the serenity and grace."
          </p>
        </div>
      </div>

      <div className="flex">
        <LatestVediosofGuruji />
      </div>
    </div>
  )
}
