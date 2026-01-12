import { useEffect, useState } from 'react'
import Slider from 'react-slick'

// Importing styles for react-slick
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { CardForLatestVedioOfGuruji } from '../../MediaCard/VideoCard/CardForLatestVedioOfGuruji'

const dummyVideos = [
  { url: 'http://www.shripatigroup.com/media/CLDTV/Videos/Files/2.mp4', title: 'Guruji Welcome' },
  { url: 'http://www.shripatigroup.com/media/CLDTV/Videos/Files/3.mp4', title: 'Guruji Darshan' },
  { url: 'http://www.shripatigroup.com/media/CLDTV/Videos/Files/4.mp4', title: 'Guruji Satsang' }
]

export const LatestVediosofGuruji = () => {
  const [hoveredIndex, setHoveredIndex] = useState(-1)

  useEffect(() => {
    console.log(
      'Video URLs:',
      dummyVideos.map((video) => video.url)
    )
  }, [])

  const settings = {
    speed: 500,
    slidesToShow: Math.min(dummyVideos.length, 3),
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(dummyVideos.length, 2),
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
    <div className="slider-container group px-6 py-2 my-6 w-full">
      {/* Header */}
      <div className="flex flex-row justify-between items-center px-4 py-5">
        <h1 className="text-xl text-white font-semibold">Guruji’s Blessings</h1>
        <h1 className="text-white text-sm hidden group-hover:block hover:text-primary-ADCONNECTRED hover:cursor-pointer transition duration-300">
          View more
        </h1>
      </div>

      {/* Slider */}
      {dummyVideos.length > 0 ? (
        <Slider {...settings}>
          {dummyVideos.map((item, index) => (
            <div
              key={index}
              className="relative px-2 group transition-transform transform hover:scale-105 rounded-lg"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(-1)}
              style={{ height: '300px' }} // Adjust card height
            >
              <CardForLatestVedioOfGuruji product={item} isPlaying={hoveredIndex === index} />
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-white text-center py-4">No videos available.</p>
      )}
    </div>
  )
}
