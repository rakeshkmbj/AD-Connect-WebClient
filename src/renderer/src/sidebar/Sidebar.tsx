import { motion } from 'framer-motion'
import { PiTrademarkRegisteredFill } from 'react-icons/pi'
import { RiAdvertisementLine } from 'react-icons/ri'
import { FaBars, FaHome, FaLink } from 'react-icons/fa'
import { IoTvSharp } from 'react-icons/io5'
import { MdOutlineVideoSettings } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { SlBookOpen } from 'react-icons/sl'
import avtarImg from '../../src/assets/user.png'
import CompanyLogo from '../assets/Logo/logo.jpeg'
import CheckIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'

import toast from 'react-hot-toast'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import LogoutIcon from '@mui/icons-material/Logout'
import { resetState } from '@renderer/Security/actions/resetAction'


export const Sidebar = ({ isOpen, toggle }) => {
  const { screenId } = useSelector((state: any) => state.adConnectTv)
  const validateState = useSelector((state: any) => state.validate)
  const linkedDeviceData = useSelector((state: any) => state.Auth.linkedDeviceStatusData)
  const loginData = useSelector((state: any) => state.Auth.loginData)
  const deviceStatusData = useSelector((state: any) => state.Auth.deviceStatusData)
  const dispatch = useDispatch()

  useEffect(() => {
    // console.log(validateState.isSidebarVisible)
    // console.log('data from side bar ', deviceStatusData)
    return () => { }
  }, [])

  const logoutScreen = async () => {
    const payload = {
      screenId: screenId
    }
    try {
      const apiEndpoint = 'LogoutScreen_Frm_Client'
      const response = await window.adConnect.apiCall(apiEndpoint, payload)
      // console.log(response);
      dispatch(resetState())
      linkedDeviceData.tV_CONNECTED_FLAG_FOR_LOGIN ? toast.success(response.data, { duration: 5000 }) : toast.error("Device Already Loged out", { duration: 5000 })

    } catch (error) {
      // console.log(error)
      toast.error('LogOut Failed failed', { duration: 5000 })
    }

  }

  const handleDoohClick = () => {
    if (deviceStatusData.screen_Registered_on_AD_CTV) {
      toast.error(
        'You cannot register this screen as DOOH because it is already registered as AD-Connect TV.',
        {
          duration: 5000
        }
      )
    }
  }

  const handleTvClick = () => {
    if (deviceStatusData.screen_Registerd_on_AD_DOOH) {
      toast.error(
        'You cannot register this screen as AD-Connect TV because it is already registered as DOOH.',
        {
          duration: 5000
        }
      )
    }
  }

  return (
    <div className={`flex ${validateState.isSidebarVisible ? '' : 'hidden'}`} id="sidebar">
      <motion.div
        animate={{ width: isOpen ? '200px' : '45px' }}
        className="bg-primary-1000 text-white h-full flex flex-col"
      >
        <div className="flex flex-row justify-between items-center p-4">
          {isOpen && <h1 className="sm:text-sm md:text-md lg:text-xl">AD-Connect</h1>}
          <FaBars className="md:text-xl sm:text-sm cursor-pointer" onClick={toggle} />
        </div>
        {isOpen && (
          <div className="flex flex-row h-30 gap-2 pl-4 mb-6 transition-all">
            <div className="avatar">
              <div className="md:w-24 w-16 rounded border">
                <img src={avtarImg} alt="User" />
              </div>
            </div>
            <div className="justify-center flex flex-col gap-3">
              <h1 className="flex justify-between items-center gap-2">
                DOOH
                {deviceStatusData.screen_Registerd_on_AD_DOOH ? (
                  <CheckIcon className="text-green-500" fontSize="small" />
                ) : (
                  <CancelIcon className="text-red-500" fontSize="small" />
                )}
              </h1>
              <h1 className="flex items-center justify-center gap-2">
                TV
                {deviceStatusData.screen_Registered_on_AD_CTV ? (
                  <CheckIcon className="text-green-500" fontSize="small" />
                ) : (
                  <CancelIcon className="text-red-500" fontSize="small" />
                )}
              </h1>
            </div>
          </div>
        )}
        {isOpen && (
          <div className="flex flex-col h-30 place-items-start justify-center pl-2 mb-6 transition-all px-10">
            <p className="text-black font-bold sm:text-sm">
              UserName: {loginData ? loginData.d2C_CLDTV_CUSTMR_PROF_FIRST_NAME : 'null'}
            </p>
            <h1 className="text-black sm:text-sm font-bold">
              USER ID: {linkedDeviceData ? linkedDeviceData.user_Registered_ID : 'null'}
            </h1>
          </div>
        )}

        <section className="overflow-y-auto h-full">
          <ul className="menu text-white sm:text-sm md:space-y-4 space-y-0">
            <li className="hover:bg-orange-500 rounded text-sm">
              <Link to="/Home" className="flex items-center space-x-2 p-2">
                <FaHome className="sm:text-sm md:text-lg text-black" />
                {isOpen && <span>Home</span>}
              </Link>
            </li>
            <li className="hover:bg-orange-500 rounded text-sm">
              <details open={isOpen}>
                <summary className="flex items-center space-x-2 p-2">
                  <PiTrademarkRegisteredFill className="sm:text-sm md:text-lg text-black" />
                  {isOpen && <span>Register Screen</span>}
                </summary>
                <ul className="flex flex-col gap-2">
                  <li className="text-black hover:bg-orange-500 rounded text-sm">
                    <Link
                      to={deviceStatusData.screen_Registered_on_AD_CTV ? '#' : '/RegisterDooh'}
                      className="flex items-center"
                      onClick={handleDoohClick}
                    >
                      <RiAdvertisementLine className="sm:text-sm md:text-lg lg:text-xl text-black" />
                      {isOpen && <span className="sm:text-sm">DOOH Screen</span>}
                    </Link>
                  </li>
                  <li className="text-black hover:bg-orange-500 rounded text-sm">
                    <Link
                      to={deviceStatusData.screen_Registerd_on_AD_DOOH ? '#' : '/RegisterAdConnect'}
                      className="flex items-center"
                      onClick={handleTvClick}
                    >
                      <IoTvSharp className="sm:text-sm md:text-lg lg:text-xl text-black" />
                      {isOpen && <span className="sm:text-sm">Register TV Screen</span>}
                    </Link>
                  </li>
                </ul>
              </details>
            </li>
            <li className="hover:bg-orange-500 rounded text-sm">
              <Link to="/dooh" className="flex items-center space-x-2 p-2">
                <RiAdvertisementLine className="sm:text-sm md:text-lg lg:text-xl text-black " />
                {isOpen && <span className="sm:text-sm ">AD-Connect DOOH</span>}
              </Link>
            </li>
            <li className="hover:bg-orange-500 rounded text-sm">
              <Link to="/linkDeviceWithMasterApp" className="flex items-center space-x-2 p-2">
                <FaLink className="sm:text-sm md:text-lg lg:text-xl text-black" />
                {isOpen && <span className="sm:text-sm   ">Connect & Login</span>}
              </Link>
            </li>

            <li className="hover:bg-orange-500 rounded text-sm">
              <Link to="/" className="flex items-center space-x-2 p-2">
                <MdOutlineVideoSettings className="sm:text-sm md:text-lg lg:text-xl text-black" />
                {isOpen && <span>Change Usage Mode</span>}
              </Link>
            </li>
            <li className="hover:bg-orange-500 rounded text-sm">
              <Link
                to="/"
                className="flex items-center space-x-2 p-2 text-primary-ADCONNECTRED  font-normal underline"
              >
                <SlBookOpen className="sm:text-sm md:text-lg lg:text-xl text-primary-ADCONNECTRED" />
                {isOpen && <span>C-TV User Guide</span>}
              </Link>
            </li>
          </ul>
        </section>
        {isOpen && (
          <div className="flex flex-col gap-2 h-50 w-full">
            <div className="flex gap-0 items-center left-0 justify-start px-2 hover:bg-yellow-700">
              <div className="w-9 mx-1 justify-center items-center bg-primary-red">
                <LogoutIcon transform="rotate(180)" fontSize="large" />
              </div>
              <h1
                onClick={() => logoutScreen()}
                className="text-white font-bold sm:text-sm md:text-md lg:text-lg hover:cursor-pointer"
              >
                C-TV Logout
              </h1>
            </div>
            <div className="flex justify-end">
              <img src={CompanyLogo} alt="Company Logo" className="w-20 h-19 rounded" />
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}
