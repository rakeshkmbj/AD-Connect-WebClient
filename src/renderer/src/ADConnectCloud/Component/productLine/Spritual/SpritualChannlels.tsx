import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import {  SpritualData } from '@renderer/ADConnectCloud/DataForTv'
import { OttChannlesCard } from '../../MediaCard/OttChannlesCard'
import { useNavigate } from 'react-router-dom'
// Assuming you have a reusable `Card` component.

export const SpritualChannles = () => {
  const navigation = useNavigate()
  const settings = {
    // dots: true,
    // infinite: true,
    speed: 500,
    slidesToShow: 5,
    // centerMode: true,
    slidesToScroll: 1,
    
    arrows: true,
  
   
        responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  }

  return (
    <div className="slider-container group px-10 py-2 my-2 w-[100%] ">
      <div className="flex flex-row justify-between items-center px-3 py-5">
        <h1 className='text-xl text-white'> Guruji’s Blessings </h1>
        <h1 onClick={()=> navigation('/ADConnectHome/GurujiBlessings')} className='text-white text-sm hidden group-hover:block hover:text-primary-ADCONNECTRED hover:cursor-pointer' > View more</h1>
      </div>
      <Slider {...settings}>
        {SpritualData?.map((item, index) => (
          <div key={index} className="px-3">
            <OttChannlesCard product={item} />
          </div>
        ))}
      </Slider>
    </div>
  )
}
