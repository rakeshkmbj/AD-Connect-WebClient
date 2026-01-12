import AliceCarousel from 'react-alice-carousel'
import { Button } from '@mui/material'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { useEffect, useState } from 'react'
import Card from '../MediaCard/Card'
import 'react-alice-carousel/lib/alice-carousel.css'

const ChannelCarosoul = (props: any) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const slidePrev = () => setActiveIndex(activeIndex > 0 ? activeIndex - 1 : 0)
  const slideNext = () =>
    setActiveIndex(activeIndex < props.data.length - 5 ? activeIndex + 1 : activeIndex)

  const syncActiveIndex = ({ item }) => setActiveIndex(item)

  useEffect(() => {
    console.log(props)
  }, [props.data])

  const responsive = {
    0: {
      items: 1.5,
      itemsFit: 'contain'
    },
    568: {
      items: 2.5,
      itemsFit: 'contain'
    },
    1024: {
      items: 5.5,
      itemsFit: 'contain'
    }
  }

  // Force the carousel items into a row layout
  const items = props.data.map((item, index) => (
    <div
      key={index}
      className="inline-block px-2"
      style={{
        width: '200px',
        display: 'inline-block'
      }}
    >
      <Card item={item} />
    </div>
  ))

  return (
    <div className="relative px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-extrabold text-gray-900 ">{props.section}</h2>
      <div className="relative border p-5">
        <AliceCarousel
          disableButtonsControls
          disableDotsControls
          mouseTracking
          items={items}
          activeIndex={activeIndex}
          responsive={responsive}
          onSlideChanged={syncActiveIndex}
          animationType="fadeout"
          animationDuration={600}
          // controlsStrategy="alternate"
        />

        {/* Next button */}
        {activeIndex < items.length - 5 && (
          <Button
            onClick={slideNext}
            variant="contained"
            sx={{
              position: 'absolute',
              top: '50%',
              right: 0,
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.9)'
              }
            }}
          >
            <ArrowForwardIosIcon />
          </Button>
        )}

        {/* Previous button */}
        {activeIndex > 0 && (
          <Button
            onClick={slidePrev}
            variant="contained"
            sx={{
              position: 'absolute',
              top: '50%',
              left: 0,
              transform: 'translateY(-50%) rotate(180deg)',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.9)'
              }
            }}
          >
            <ArrowForwardIosIcon />
          </Button>
        )}
      </div>
    </div>
  )
}

export default ChannelCarosoul
