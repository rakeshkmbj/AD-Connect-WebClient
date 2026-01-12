import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { videoList } from '@renderer/Data/Networkstorage'
import { CartoonCard } from '../../MediaCard/CartoonProductLineCard/CartoonCard'
export const CartoonproductLine = () => {
  const settings = {
    speed: 500,
    slidesToShow: Math.min(videoList.length, 4), // Limit to max 3 visible slides
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(videoList.length, 2), // Show 2 slides for medium screens
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1, // Show 1 slide for small screens
          slidesToScroll: 1
        }
      }
    ]
  }
  return (
    <div className="slider-container group px-9 py-8 my-6   rounded-lg shadow-md overflow-hidden">
      {/* Header */}
      <div className="flex flex-row justify-between items-center px-4 pb-4">
        <h1 className="text-2xl text-white font-bold">Latest Cartoon</h1>
        <button className="text-sm text-primary-ADCONNECTRED font-medium hidden group-hover:block transition duration-300 hover:underline">
          View more
        </button>
      </div>

      {/* Slider */}
      <Slider {...settings}>
        {videoList?.map((item, index) => (
          <div
            key={index}
            className="relative px-4  transition-transform transform hover:scale-105 hover:z-10"
          >

            <CartoonCard product={item} />
          </div>
        ))}
      </Slider>
    </div>
  )
}
