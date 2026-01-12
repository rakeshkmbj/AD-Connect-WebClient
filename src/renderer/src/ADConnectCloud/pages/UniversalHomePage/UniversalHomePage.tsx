import { Footer } from '@renderer/ADConnectCloud/footer/Footer'
import NavigationBar from '../../NavigationBar/NavigationBar'
import { Outlet } from 'react-router-dom'


export const UniversalHomePage = () => {

  return (
    <div className="flex flex-col ">
      {/* Navigation Bar */}
      <NavigationBar />
      {/* carousel for advertisment */}

      {/* // render component here  */}
      <div className="my-16 ">
        <Outlet />
      </div>

      {/* footer */}


      <Footer />
    </div>
  )
}
