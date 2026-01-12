import { Detector } from 'react-detect-offline'
import InternetErrorPage from '../InternetError/InternetErrorPage'
export const CheckInternet = (props: any) => {
  return (
    <>
      <Detector
        render={({ online }) => (
          <div className={online ? 'normal' : 'warning'}>
            {online ? props.children : <InternetErrorPage />}
          </div>
        )}
      />
    </>
  )
}
