import AliceCarousel from 'react-alice-carousel'
import 'react-alice-carousel/lib/alice-carousel.css'
import image1 from '../../assets/asset 4.jpeg'
import image2 from '../../assets/asset 5.jpeg'
import image3 from '../../assets/asset 7.jpeg'
import image4 from '../../assets/asset 6.jpeg'
import image5 from '../../assets/asset 8.jpeg'


export const HomePageAdvertisement = () => {
  const homeCarouselData = [
    {
      image: image1
    },
    {
      image: image2
    },
    {
      image: image3
    },
    {
      image: image4
    },
    {
      image: image5
    },

    // {
    //   image: image7
    // },
    // {
    //   image: image6
    // }
  ]

  const item = homeCarouselData.map((item: any) => (
    <div className='flex justify-center h-[800%] border-red-300 '>
      <img
      className="cursor-pointer rounded-md "
      //   onClick={() => navigate(item.path)}
      src={item.image}
      alt=""
      //   onDragStart={handleDragStart}
      role="presentation"
    />
    </div>
  ))
  return (
    <AliceCarousel
      mouseTracking
      items={item}
      autoPlay
      infinite
      autoPlayInterval={2000}
      disableButtonsControls
      disableDotsControls
      animationType="fadeout"
    />
  )
}
