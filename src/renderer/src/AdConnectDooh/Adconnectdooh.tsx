import  { useEffect, useState } from 'react'
import ReactPlayer from 'react-player'
import { adList, videoList } from '../Data/Networkstorage'

export const Adconnectdooh = () => {
  const [toggleAd, setToggleAd] = useState(false)
  const [progress, setProgress] = useState(0)
  const [interruptTime, setInterruptTime] = useState({ timeone: 40, timetwo: 120 })
  const [skipCountdown, setSkipCountdown] = useState(10)
  const [isPlaying, setIsPlaying] = useState(true)
  const [mediaProgress, setMediaProgress] = useState(0)
  const [adIndex, setAdindex] = useState(0)

  useEffect(() => {
    if (progress >= interruptTime.timeone && progress <= interruptTime.timeone + 1) {
      setToggleAd(true)
      setInterruptTime({ timeone: -1, timetwo: 120 })
      setIsPlaying(false)
    }
    if (progress >= interruptTime.timetwo && progress <= interruptTime.timetwo + 1) {
      setToggleAd(true)
      setInterruptTime({ timeone: -1, timetwo: -1 })
      setIsPlaying(false)
    } else {
      // console.log(progress)
    }
  }, [progress])

  useEffect(() => {
    if (toggleAd) {
      const countdownInterval = setInterval(() => {
        setSkipCountdown((prev) => prev - 1);
      }, 1000);
  
      if (skipCountdown <= 0) {
        clearInterval(countdownInterval);
        return () => {}; // Return an empty cleanup function
      }
  
      return () => clearInterval(countdownInterval);
    }
  
    return () => {}; // Return an empty cleanup function if toggleAd is false
  }, [toggleAd, skipCountdown]);
  const media = videoList
  const admedia = adList
  const [index, setIndex] = useState(0)

  const onEnd = () => {
    setIndex(index + (1 % media.length))
  }

  const onProgress = (e: any) => {
    // console.log(e.playedSeconds)
    setProgress(e.playedSeconds)
    if (!toggleAd) setMediaProgress(e.playedSeconds)
  }

  const skipAd = () => {
    setAdindex(adIndex + (1 % admedia.length))
    setToggleAd(false)
    setSkipCountdown(10)
    setIsPlaying(true)
    console.log('skip ad clicked')
  }

  return (
    <div className="flex justify-center w-screena h-screen items-center  bg-gray-900">
      <div className="relative w-full h-screen bg-black rounded-lg shadow-lg">
        <ReactPlayer
          url={media[0].url}
          playing={!toggleAd && isPlaying}
          controls={true}
          volume={1}
          width="100%"
          height="100%"
          className="rounded-lg overflow-hidden"
          onEnded={onEnd}
          onProgress={onProgress}
          progressInterval={1000}
          playbackRate={1}
          startPosition={mediaProgress}
        />
        {toggleAd && (
          <div className="absolute top-0 left-0 w-screen h-screen  flex flex-col justify-center items-center bg-black bg-opacity-75 z-10">
            <ReactPlayer
              url={admedia[adIndex].url}
              playing={true}
              volume={1}
              width="100%"
              height="100%"
              className="rounded-lg overflow-hidden"
              onEnded={skipAd}
            />
            {skipCountdown > 0 ? (
              <label className="absolute bottom-4 left-4 bg-slate-400 text-black text-sm px-2 py-1 rounded">
                Skip in {skipCountdown}...
              </label>
            ) : (
              <label
                className="absolute bottom-4 left-4 bg-slate-400 text-black text-sm px-2 py-1 rounded cursor-pointer"
                onClick={skipAd}
              >
                Skip
              </label>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
