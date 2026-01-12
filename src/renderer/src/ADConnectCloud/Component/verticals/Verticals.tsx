import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { data } from '@renderer/ADConnectCloud/DataForTv'
import Card from '../MediaCard/Card' // Assuming you have a reusable `Card` component.

export const Verticals = () => {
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
    <div className="slider-container  px-10 py-2 my-5 w-[100%] ">
      <div className="flex flex-row justify-between items-center px-3 py-5">
        <h1 className='text-xl'> New release</h1>
        <h1> View more</h1>
      </div>
      <Slider {...settings}>
        {data?.map((item, index) => (
          <div key={index} className="px-3">
            <Card product={item} />
          </div>
        ))}
      </Slider>
    </div>
  )
}
