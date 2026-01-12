import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useEffect, useState } from 'react'
import * as Yup from 'yup'
import toast from 'react-hot-toast'
import { TextLoader } from '@renderer/ui/TextLoader'
import { deviceId, imgURL } from '@renderer/ui/constatns'
import { useDispatch, useSelector } from 'react-redux'

import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import CancelIcon from '@mui/icons-material/Cancel'

import { Button } from '@renderer/ui/Button'
import { setLinkedDeviceStatusData, setLoginData } from '@renderer/Security/reducers/AuthSlice'
import { useNavigate } from 'react-router-dom'
import { setIsSidebarVisible } from '@renderer/Security/reducers/ValidateSlice'

interface Ivalue {
  mobileNo: string
  pin: string
}

export const LinkDeviceWithMasterApp = () => {
  const [fetchedQR, setFetchedQR] = useState('')

  const { screenId } = useSelector((state: any) => state.adConnectTv)
  // const { deviceId } = useSelector((state: any) => state.adConnectTv)
  const ipAddress = useSelector((state: any) => state.Auth.ipAddress)
  const linkstatus = useSelector((state: any) => state.Auth.linkedDeviceStatusData)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  //formated time
  const date = new Date(linkstatus ? linkstatus.last_Checked_Date_Time : 'null') // Parse the string into a Date object
  const formattedDate = date.toLocaleDateString('en-US') // Get date in MM/DD/YYYY or adjust locale as needed
  const formattedTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true // Ensures AM/PM format
  })
  const displayDateTime = `${formattedDate} ${formattedTime}`

  useEffect(() => {
    // console.log('Screen id Getting from First Time Registration', screenId)
  }, [])

  //login Function
  const loginforCloudTv = async () => {
    try {
      const endPoint = `D2C_ONE_TV_ONE_WORLD_LOGIN/${linkstatus.user_Registered_ID}`

      const response = await window.adConnect.getCall(endPoint)
      // console.log('data from cloud tv login', response.data[0])

      dispatch(setLoginData(response.data[0]))
      handleEnterClick()
      toast.success("Login Successfully", { duration: 5000 })
      navigate('/ad-connect-tv')
    } catch (error) {
      // console.log(error)
      toast.error('Login Failed', { duration: 5000 })
    }
  }
  const handleEnterClick = () => {
    // console.log('Sidebar is hidden now')
    dispatch(setIsSidebarVisible(false))
  }
  // check linked Status here
  const checkLinkedDeviceStatus = async () => {
    try {
      // console.log('Ritik')
      const apiEndPoint = `CheckClientLinkLoginStatus/${screenId}/${ipAddress}`

      const response = await window.adConnect.getCall(apiEndPoint)

      // console.log(response.data)

      dispatch(setLinkedDeviceStatusData(response.data))
      if (response.data.tV_CONNECTED_FLAG_FOR_LOGIN) {
        toast.success('Device is already linked', { duration: 5000 })
      } else {
        toast.error('Device is not linked', { duration: 5000 })
      }
    } catch (error) {
      // console.log(error)
    }
  }

  const initialValues: Ivalue = {
    mobileNo: '',
    pin: ''
  }

  const validationSchema = Yup.object({
    mobileNo: Yup.string().required('Mobile number is required'),
    pin: Yup.string().required('PIN is required')
  })

  const LinkDeviceOfflineHandler = async (payload: object) => {
    try {
      // console.log(payload)

      const apiEndPoint = 'LinkDeviceOffline'
      const response = await window.adConnect.apiCall(apiEndPoint, payload)
      // console.log(response)

      if (response.success) {
        toast.remove('one')
        toast.success(response.data, { duration: 5000 })
      } else {
        toast.error('Error....', { duration: 5000 })
      }
    } catch (error) {
      toast.error('Registration failed', { duration: 5000 })
    }
  }

  const handleSubmitForm = (
    values: Ivalue,
    { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void }
  ) => {
    toast.loading('Loading...', { duration: Infinity, id: 'one' })
    const payload = {
      regMobileNO: values.mobileNo,
      pin: values.pin,
      deviceId: deviceId
    }
    LinkDeviceOfflineHandler(payload)
    setSubmitting(false)
  }


  const fetchQrCode = async (id: any) => {
    const endPoint = `DisplayDeviceQR/${id}`
    try {
      const response = await window.adConnect.getCall(endPoint)
      if (response.success) {
        setFetchedQR(response.data[0].d2cCldtvDeviceQrCodeImg)
      } else {
        // console.error('Failed to fetch data:', response.error)
        toast.error(' to fetch QR Code')
      }
    } catch (error) {
      console.error('Error in fetchData:', error)
    }
  }

  const getFormattedImageUrl = (relativePath: string) => {
    if (!relativePath) return ''
    return imgURL + relativePath.replace(/\\/g, '/').replace('~/', '')
  }

  useEffect(() => {
    fetchQrCode(deviceId)
    // console.log('Data Fetched from adConnect Slice ', screenId)

    // console.log('Ip Address Fetched In The Component', ipAddress)
    // console.log('linkstatus Fetched In The Component', linkstatus)
  }, [])

  return (
    <div className="w-screen h-screen flex flex-col justify-start items-start overflow-scroll bg-white  ">
      {/*  Header */}
      <div className="navbar bg-slate-50 flex justify-center items-center border">
        <p className="sm:text-lg md:text-xl lg:text-2xl   text-black font-bold ">
          Link & Login AD-Connect TV
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        className="bg-orange-400 flex flex-row justify-center ml-2 w-[200px] rounded-b-lg py-[5px]  md:px-[20px] "
      >
        <p className='text-white font-bold'>AD-Connect User</p>

      </div>

      <div className="flex flex-col  justify-center w-full  items-center gap-10 md:flex-row   lg:flex-row  mt-10  lg:ml-[120px]  py-[20px]  md:px-[100px]">
        <div className="flex flex-col md:flex-row lg:flex-row items-center justify-center w-[40%] gap-2  ">
          <div className="avatar">
            <div className="w-24 sm:w-16 md:w-24 lg:w-32 h-24 sm:h-16 md:h-24 lg:h-32 transition-all  rounded">
              <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
            </div>
          </div>
          <div className="flex-1 w-full max-w-[200px] p-2 bg-white rounded-md shadow-sm">
  {/* Connected Status */}
  <div className="flex items-center gap-2 mb-1">
    <p className="text-black font-bold text-xs sm:text-sm">
      Connected:
    </p>
    {linkstatus?.tV_CONNECTED_FLAG_FOR_LOGIN ? (
      <CheckCircleIcon className="text-green-500" fontSize="small" />
    ) : (
      <CancelIcon className="text-red-500" fontSize="small" />
    )}
  </div>

  {/* Screen ID */}
  <div className="flex justify-between items-center mb-1">
    <p className="text-black font-semibold text-xs sm:text-sm">
      Screen Id:
    </p>
    <p className="text-primary-ADCONNECTRED font-semibold text-xs sm:text-sm">
      {linkstatus ? linkstatus.userScreenId : 'null'}
    </p>
  </div>

  {/* User ID */}
  <div className="flex justify-between items-center mb-1">
    <p className="text-black font-semibold text-xs sm:text-sm">
      User Id:
    </p>
    <p className="text-primary-ADCONNECTRED font-semibold text-xs sm:text-sm">
      {linkstatus ? linkstatus.user_Registered_ID : 'null'}
    </p>
  </div>

  {/* Last 5 Digits of User Mobile */}
  <div className="flex justify-between items-center mb-1">
    <p className="text-black font-semibold text-xs sm:text-sm">
      5 Digit Mobile:
    </p>
    <p className="text-primary-ADCONNECTRED font-semibold text-xs sm:text-sm">
      {linkstatus?.user_Mobile
        ? `*****${linkstatus.user_Mobile.slice(-5)}`
        : 'N/A'}
    </p>
  </div>

  {/* Last Checked DateTime */}
  <div className="border-t pt-1 mt-1">
    <p className="text-black font-semibold text-xs sm:text-sm underline">
      Last Checked:
    </p>
    <p className="text-primary-ADCONNECTRED font-semibold text-xs sm:text-sm">
      {displayDateTime}
    </p>
  </div>
</div>


        </div>

        <div className="flex  md:ml-[200px]  lg:ml-[200px]  w-[50%] flex-coltransition-all">
          {linkstatus?.tV_CONNECTED_FLAG_FOR_LOGIN ? (
            <div className="flex flex-row gap-1 items-center">
              <CheckCircleIcon className="text-green-500" />
              <Button
                title="Login AD-Connect TV"
                onClick={loginforCloudTv}
                className="bg-orange-400 h-[50px] "
              />
            </div>
          ) : (
            <h1 className="font-bold  w-[300px] text-black items-center">
              Please connect your TV with Registered User and do Login{' '}
            </h1>
          )}
        </div>
      </div>

      {/* Content based on selected tab */}
      <div className="flex  flex-col md:flex-row mt-5   h-[500px] w-screen  items-center  ">
        <div className="flex flex-col w-[100%] items-center ">
          <div className="relative flex flex-col md:flex-row h-auto py-[60px] px-[10px]  items-center justify-center gap-2 border-4 border-primary-ADCONNECTRED  w-[70%] ">
            <div className="absolute flex top-0 md:h-[40px] lg:h-[40px] h-[60px] rounded w-[70%] items-center justify-center  font-bold lg:text-xl left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white bg-primary-ADCONNECTRED  sm:text-sm ">
              <p className='text-center text-sm md:text-md lg:text-lg'>Connect Your C-TV with registered Users for Login</p>
            </div>

            <div className="absolute top-8 md:top-5 lg:top-5 lg:text-lg   md:text-md  sm:text-sm font-semibold text-gray-500 ">
              ** If already Connected with status <CheckCircleIcon className="text-green-500"  fontSize='small' />{' '}
              for required user then Login directly
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 md:w-44 lg:w-56 my-3">
                {fetchedQR ? (
                  <img src={getFormattedImageUrl(fetchedQR)} alt="QR Code" className="w-full h-full" />
                ) : (
                  <div className="  lg:w-44 lg:h-40 sm:h-24  sm:w-52 p-5 text-black border mb-10 border-black">
                    <p className="font-bold text-sm md:text-md ">QR not Available Link Device Offline</p>
                  </div>
                )}
              </div>

              <h1 className="text-sm underline lg:text-lg font-bold text-black">
                Scan QR Code Using Master Mobile App
              </h1>
            </div>

            <div className="divider md:divider-horizontal text-primary-ADCONNECTRED font-bold text-sm md:text-md lg:text-lg">
              OR
            </div>

            <div className="flex-col flex ml-3">
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmitForm}
              >
                {({ isSubmitting }) => (
                  <Form className="flex-col flex justify-center items-center gap-3 ">
                    <Field
                      type="tel"
                      name="mobileNo"
                      placeholder="Register Mobile No"
                      className="input input-bordered input-warning w-full input-sm md:input-md max-w-xs  text-black"
                    />
                    <ErrorMessage name="mobileNo" component="div" className="text-red-500" />
                    <Field
                      type="password"
                      name="pin"
                      placeholder="PIN"
                      className="input input-bordered input-warning input-sm  md:input-md  w-full max-w-xs  text-black"
                    />
                    <ErrorMessage name="pin" component="div" className="text-red-500" />

                    <label className="text-sm md:text-md lg:text-xl  underline font-bold text-black">
                      Send for an offline Connection Validation
                    </label>

                    <button
                      type="submit"
                      className="btn hover:bg-blue-950 bg-primary-ADCONNECTRED text-white"
                      disabled={isSubmitting}
                    >
                      Send Request
                    </button>
                    {isSubmitting && (
                      <TextLoader text="wait a while.." isloading={isSubmitting} />
                    )}
                  </Form>
                )}
              </Formik>
            </div>

            <div className="absolute -bottom-11  left-9   items-center justify-center font-bold text-xl right-1/2 transform  -translate-y-1/2 animate-bounce  ">
              <Button
                title="Click to Check Connection Status"
                onClick={() => checkLinkedDeviceStatus()}
                className=" bg-black  text-white text-sm "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
