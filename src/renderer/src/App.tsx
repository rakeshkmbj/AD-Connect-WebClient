import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './Component/Layout'
import { Home } from './Component/Home/Home'
import { Adconnectdooh } from './AdConnectDooh/Adconnectdooh'
import { UniversalHomePage } from './ADConnectCloud/pages/UniversalHomePage/UniversalHomePage'
import { AdConnectTv } from './ADConnectCloud/AdConnectHome/AdConnectTv'
import { LinkDeviceWithMasterApp } from './Component/ConnectWithMasterApp/LinkDeviceWithMasterApp'
import { DoohRegistaration } from './Component/Registeration/Dooh/DoohRegistaration'
import { RegisterAdConnect } from './Component/Registeration/registerScreenwithADC/RegisterScreenwithADC'
import { v4 as uuidv4 } from 'uuid'
import { useDispatch } from 'react-redux'
import { useEffect, useState } from 'react'
import { setDeviceUuId, setIsSidebarVisible } from './Security/reducers/ValidateSlice'

import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import axios from 'axios'
import { setDeviceStatusData, setIpAddress } from './Security/reducers/AuthSlice'
import { OttHomePage } from './ADConnectCloud/pages/Home/OttHomePage'
import { GurujiBlessings } from './ADConnectCloud/pages/GurujiBlessings/GurujiBlessings'
import { GurujiSubChannels } from './ADConnectCloud/pages/GurujiBlessings/SubChannelsPage/GurujiSubChannels'
import { CartoonHomePage } from './ADConnectCloud/pages/Cartoon/CartoonHomePage'
import Movies from './ADConnectCloud/pages/Movies/Movies'
import LandingPage from './ADConnectCloud/LandingPage/LandingPage'
import MeetingSchedule from './ADConnectCloud/pages/ConfrensingRoom/MeetingSchedule'
import VedioConfrenshRoom from './ADConnectCloud/pages/ConfrensingRoom/VedioConfrenshRoom'

const fetchDeviceId = (): string => {
  let id = localStorage.getItem('device_id')
  if (!id) {
    id = uuidv4()
    localStorage.setItem('device_id', id)
  }
  return id
}
const checkDeviceIsLinked = async () => {
  try {
    const id = localStorage.getItem('device_id')
    const apiEndPoint = `OnIntallChKDevice/${id}`
    console.log(apiEndPoint, 'api end point')
    const response = await window.adConnect.getCall(apiEndPoint)

    console.log('Data comming from check lined device status ', response.data)
    return response.data
  } catch (error) {
    console.error('Error checking device link:', error)
  }
}

function App(): JSX.Element {
  const [_IP, setIP] = useState('')
  const dispatch = useDispatch()

  const getData = async (): Promise<void> => {
    try {
      const res = await axios.get('https://api.ipify.org/?format=json')
      setIP(res.data.ip)
      dispatch(setIpAddress(res.data.ip))
    } catch (error) {
      console.error('Error fetching IP address:', error)
    }
  }

  useEffect(() => {
    const initializeApp = async () => {
      const linkedDeviceStatus = await checkDeviceIsLinked()
      if (linkedDeviceStatus) {
        dispatch(setDeviceStatusData(linkedDeviceStatus))
      }
      const uuid = fetchDeviceId()
      dispatch(setDeviceUuId(uuid))
      getData()
      dispatch(setIsSidebarVisible(true)) // Example state setup
    }
    initializeApp()
  }, [dispatch])
  return (
    <HashRouter>
      <Routes>
        {/* Redirect default route */}
        <Route path="/" element={<Navigate to="/Home" replace />} />

        {/* Primary routes */}
        <Route path="/" element={<Layout />}>
          <Route path="/Home" element={<Home />} />
          <Route path="/dooh" element={<Adconnectdooh />} />
          <Route path="/RegisterDooh" element={<DoohRegistaration />} />
          <Route path="/linkDeviceWithMasterApp" element={<LinkDeviceWithMasterApp />} />
          <Route path="/ad-connect-tv" element={<AdConnectTv />} />
          <Route path="/landingPage" element={<LandingPage />} />
          <Route path="/RegisterAdConnect" element={<RegisterAdConnect />} />
          <Route path="/MeetingScheedule" element={<MeetingSchedule />} />
          <Route path="/MeetingSchedule/Conference" element={<VedioConfrenshRoom />} />
        </Route>

        {/* Secondary routes under UniversalHomePage */}

        <Route path="/ADConnectHome" element={<UniversalHomePage />}>

          {/* Default child route */}

          <Route index element={<OttHomePage />} />
          {/* Additional child routes */}
          <Route path="/ADConnectHome/GurujiBlessings" element={<GurujiBlessings />} />
          <Route
            path="/ADConnectHome/GurujiBlessings/GurujiSubChannels"
            element={<GurujiSubChannels />}
          />
          <Route
            path="/ADConnectHome/Movies"
            element={<Movies />}
          />
          <Route path="/ADConnectHome/CartoonHomePage" element={<CartoonHomePage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
