import { useState } from 'react'
import toast from 'react-hot-toast'
import ReactPlayer from 'react-player'
import { useNavigate } from 'react-router-dom'

export const CardForLatestVedioOfGuruji = ({ product, isPlaying }) => {
  const navigate = useNavigate()
  const [isInfoVisible, setIsInfoVisible] = useState(false) // State for toggling info visibility

  const toggleInfo = (e) => {
    e.stopPropagation() // Prevent triggering the card's onClick
    setIsInfoVisible((prev) => !prev)
  }

  const handleInfoClick = (infoType) => {
    toast.error(`${infoType} `, {
      duration: 3000,
      icon: '🚨',
      position: 'top-center',
      style: {
        backgroundColor: '#A50021', // Change to your desired color
        color: '#ffffff' // Text color
      }
    })
  }

  return (
    <div
      className="relative rounded-lg overflow-hidden mx-2 shadow-lg bg-red-400 hover:shadow-xl transition-shadow duration-300 cursor-pointer"
      onClick={() =>
        navigate('/ADConnectHome/CartoonHomePage', {
          state: {
            product: product, // Pass the product details
            additionalData: 'Some extra data' // Add any additional data
          }
        })
      }
      style={{ width: '300px', height: '200px', position: 'relative' }} // Added relative positioning
    >
      <ReactPlayer
        url={product.url}
        playing={isPlaying} // Plays video only on hover
        controls={false} // Hide controls for a cleaner look
        loop // Loop video playback
        muted // Always muted for hover effect
        width="100%"
        height="100%"
        className="rounded-lg"
      />
      {/* Overlay for Title */}
      <div className="absolute flex flex-row justify-between items-center bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2">
        <h3 className="text-white text-sm font-semibold truncate">{product.title}</h3>
        <div className="hover:text-primary-ADCONNECTRED">
          <button
            onClick={toggleInfo}
            className="text-white text-sm underline font-bold hover:text-primary-ADCONNECTRED"
          >
            Info
          </button>
        </div>
      </div>
      {/* Conditional Small Data Section */}
      {isInfoVisible && (
        <div
          className="absolute bottom-7 right-0 bg-black p-2 text-white text-xs rounded shadow-md"
          onClick={(e) => e.stopPropagation()} // Prevent card navigation when clicking inside the info box
        >
          <p
            className="sm:text-sm border-b hover:text-primary-ADCONNECTRED border-white my-1 cursor-pointer text-white"
            onClick={() => handleInfoClick('more information is not available yet')}
          >
            Detail
          </p>
          <p
            className="sm:text-sm border-b border-white hover:text-primary-ADCONNECTRED my-1 cursor-pointer text-white"
            onClick={() => handleInfoClick('more information is not available yet')}
          >
            Language
          </p>
          <p
            className="sm:text-sm border-b border-white hover:text-primary-ADCONNECTRED my-1 cursor-pointer text-white"
            onClick={() => handleInfoClick('more information is not available yet')}
          >
            Sub-title
          </p>
        </div>
      )}
    </div>
  )
}
