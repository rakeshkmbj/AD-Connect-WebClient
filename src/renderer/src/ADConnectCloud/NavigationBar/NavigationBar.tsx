import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import NotificationsIcon from '@mui/icons-material/Notifications'
import ExitToAppIcon from '@mui/icons-material/ExitToApp'
import logo from '../assets/logo/logo.jpeg'
import { useNavigate, useLocation } from 'react-router-dom'
import { setIsSidebarVisible } from '@renderer/Security/reducers/ValidateSlice'
import { useDispatch } from 'react-redux'
import { useState, useMemo } from 'react'
import clsx from 'clsx'

const   NavigationBar = () => {
  const dispatch = useDispatch()
  const navigation = useNavigate()
  const location = useLocation()
  const [isDropdownVisible, setIsDropdownVisible] = useState(false)

  const menuItems = useMemo(
    () => [
      { name: 'Home', path: '/ADConnectHome' },
      { name: 'Movies', path: '/ADConnectHome/Movies' },
      { name: 'News', path: '#' },
      { name: 'Guruji Blessings', path: '/ADConnectHome/GurujiBlessings' },
      { name: 'Live', path: '#' },
      { name: 'Tv Shows', path: '#' }
    ],
    []
  )

  const handleNavigation = (path: string) => {
    navigation(path)
  }

  const toggleDropdown = () => {
    setIsDropdownVisible((prev) => !prev)
  }

  return (
    <div className="w-screen px-6 md:px-5 py-4   flex justify-between fixed top-0 text-[14px] text-primary-400 bg-black z-[1]">
      {/* Left Section */}
      <div className="flex items-center gap-[20px]" id="navbar-left">
        <img src={logo} alt="App Logo" className="w-12 rounded" />
        <ul className=" flex list-none gap-[10px] md:gap-[20px]">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className={clsx(
                'cursor-pointer hover:text-primary-1000',
                location.pathname === item.path && 'text-primary-ADCONNECTRED  border-primary-ADCONNECTRED border-b-2 font-bold'
              )}
              onClick={() => handleNavigation(item.path)}
            >
              {item.name}
            </li>
          ))}

          <div className="relative group text-sm flex gap-3 items-center">
            {/* Trigger for dropdown */}
            <a className="moreText relative cursor-pointer flex items-center">
              More
              <ExpandMoreIcon
                fontSize="small"
                className="transition-transform duration-300 ease-in-out group-hover:rotate-180"
              />
            </a>

            {/* Dropdown menu */}
            <div className="absolute top-full  left-0  hidden w-40 bg-black shadow-md rounded-md group-hover:flex flex-col group-hover:visible">
              <ul className="py-2">
                <li className="px-4 py-2 hover:border cursor-pointer">Music</li>
                <li className="px-4 py-2 hover:border cursor-pointer">Drama</li>
                <li className="px-4 py-2 hover:border cursor-pointer">Cartoon</li>
              </ul>
            </div>
          </div>
        </ul>
      </div>

      {/* Right Section */}
      <div className="flex gap-[10px] md:gap-[20px] px-[30px]  items-center" id="navbar-right">
        <NotificationsIcon className="cursor-pointer hover:text-primary-1000 hover:scale-110" />

        {/* User Dropdown */}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            type="button"
            className="flex rounded-full bg-gray-800 text-sm focus:outline-none hover:border hover:border-white"
          >
            <img
              className="size-8 rounded-full"
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User Avatar"
            />
          </button>

          {isDropdownVisible && (
            <div
              className="absolute right-0 z-10 mt-2 w-48 rounded-md bg-black py-1 shadow-lg ring-1 ring-black/5"
              role="menu"
              aria-orientation="vertical"
            >
              <a
                href=""
                className="block px-4 py-2 text-sm text-white transition-all   hover:border "
                role="menuitem"
              >
                Your Profile
              </a>
              <a
                href=""
                className="block px-4 py-2 text-sm text-white hover:border transition-all"
                role="menuitem"
              >
                Settings
              </a>
              <a
                href=""
                className="block px-4 py-2 text-sm text-white hover:border transition-all "
                role="menuitem"
              >
                Sign out
              </a>
            </div>
          )}
        </div>

        {/* Logout Button */}
        <button
          onClick={() => {
            navigation('/')
            dispatch(setIsSidebarVisible(true))
          }}
          className="cursor-pointer"
        >
          <ExitToAppIcon className="hover:text-primary-1000 hover:scale-150" />
        </button>
      </div>
    </div>
  )
}

export default NavigationBar
