import { Sidebar } from '@renderer/sidebar/Sidebar'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'

export const Layout = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen)
  }

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* Sidebar */}
      
           <Sidebar isOpen={isDrawerOpen} toggle={toggleDrawer}  />
      
      

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 mt-0 ${isDrawerOpen ? 'mr-0' : 'ml-0'
          }`}
      >
        {/* Content */}
        <div className="w-full h-full ">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
