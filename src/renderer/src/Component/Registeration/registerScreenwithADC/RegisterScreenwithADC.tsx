import { ErrorMessage, Field, Form, Formik } from 'formik'
import { useCallback, useEffect } from 'react'
import { Button } from '../../../ui/Button'
import * as Yup from 'yup'
import { TextLoader } from '../../../ui/TextLoader'
import toast from 'react-hot-toast'
import { deviceId } from '@renderer/ui/constatns'
import { useDispatch, useSelector } from 'react-redux'
import { setDeviceId, setScreenId } from '@renderer/Security/reducers/AdConnectTvSlice'
import { setCloudeTvRegistrationFlg } from '@renderer/Security/reducers/AdConnectTvSlice'

// Interface for form values
interface IValue {
  ScreenType: string
  OsType: string
}

export const RegisterAdConnect = () => {
  const dispatch = useDispatch()
  const deviceStatusData = useSelector((state: any) => state.Auth.deviceStatusData)
  // Initial values for the form
  const initialValues: IValue = {
    ScreenType: '',
    OsType: ''
  }

  // API call to register device
  const RegPostCallHandler = useCallback(async (payload: object) => {
    try {
      const apiEndpoint = 'RegClientCldTV'
      const response = await window.adConnect.apiCall(apiEndpoint, payload)
      // console.log('response from reg api', response)
      // console.log(response.data)

      if (response.data.screenId) {
        // console.log('Device id set', response.data.screenId)

        dispatch(setScreenId(response.data.screenId))

        dispatch(setCloudeTvRegistrationFlg(true))
      }

      if (response.data === 'Device is already registered') {
        // Show a different toast notification for already registered devices
        toast.success('Device is already registered', { duration: 5000 })
      } else {
        // Handle first-time registration
        dispatch(setScreenId(response.data.screenId))
        dispatch(setDeviceId(response.data.deviceId))
        dispatch(setCloudeTvRegistrationFlg(true))
        toast.success(response.data.message, { duration: 5000 })
      }
    } catch (error) {
      // console.error(error)
      toast.error('Registration failed', { duration: 5000 })
    }
  }, [])

  // Form submission handler
  const handleSubmit = async (values: IValue) => {
    const payload = {
      deviceid: deviceId,
      deviceType: values.ScreenType,
      tV_OS_CATGRY: values.OsType
    }
    // console.log(payload)
    await RegPostCallHandler(payload)
  }

  // Validation schema for form fields
  const validationSchema = Yup.object().shape({
    ScreenType: Yup.string().required('Screen Type is required'),
    OsType: Yup.string().required('OS Type is required')
  })

  // Effect to log deviceId (for debugging)
  useEffect(() => {
    // console.log('Device ID:', deviceId)
  }, [])

  return (
    <div className="w-screen h-screen flex flex-col justify-center items-center bg-slate-100">
      {/* Header */}
      <header className="navbar bg-slate-50 flex justify-center items-center border-b">
        <h1 className="sm:text-lg md:text-xl lg:text-2xl  text-black font-bold ">
          Register Screen With AD-Connect
        </h1>
      </header>

      {/* Form */}
      <div className="flex justify-center items-center h-full">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, isValid }) => (
            <Form className="flex flex-col bg-white p-6 rounded-lg shadow-lg w-80">
              {deviceStatusData.screen_Registered_on_AD_CTV ? (
                <div>
                  <h4 className="text-green-500 text-sm font-semibold ">
                    Device is Already Registered
                  </h4>{' '}
                </div>
              ) : (
                ''
              )}
              {/* Screen Type */}
              <div className="mb-4">
                <label htmlFor="ScreenType" className="font-semibold text-black">
                  Screen Type:
                </label>
                <Field
                  id="ScreenType"
                  name="ScreenType"
                  as="select"
                  className="select select-bordered w-full mt-2 text-black"
                >
                  <option value="">Select screen usage (any one)</option>
                  <option value="window">Window Laptop/Desktop</option>
                  <option value="GoogleTv">Android Tablet/Phone</option>
                  <option value="SmartLGTv">Smart LG TV</option>
                  <option value="smartSamsungTv">Smart Samsung TV</option>
                  <option value="AppleTv">Apple TV</option>
                  <option value="smartTvOther">Smart TV Other make</option>
                  <option value="SmartDigitalWall">Smart Digital Wall</option>
                </Field>
                <ErrorMessage name="ScreenType" component="div" className="text-red-500 text-sm" />
              </div>

              {/* OS Type */}
              <div className="mb-4">
                <label htmlFor="OsType" className="font-semibold">
                  OS Type:
                </label>
                <Field
                  id="OsType"
                  name="OsType"
                  as="select"
                  className="select select-bordered w-full mt-2 text-black"
                >
                  <option value="">Select OS (Any one)</option>
                  <option value="ios">iOS</option>
                  <option value="android">Android</option>
                  <option value="google">Google</option>
                  <option value="smartOs">Smart OS</option>
                  <option value="window">Window</option>
                </Field>
                <ErrorMessage name="OsType" component="div" className="text-red-500 text-sm" />
              </div>

              {/* Submit Button */}
              <Button
                title="Register AD-Connect TV"
                disabled={isSubmitting || !isValid}
                className="mt-4 bg-orange-400"
              />

              {/* Loader */}
              {isSubmitting && <TextLoader text="Registering..." />}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}
