import  { useState } from 'react'
import { Formik, Field, ErrorMessage, Form } from 'formik'
import * as Yup from 'yup'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from '../../../ui/Button'
import { TextLoader } from '../../../ui/TextLoader'
import { setValidate } from '../../../Security/reducers/ValidateSlice'

import toast from 'react-hot-toast'
import { deviceId } from '@renderer/ui/constatns'

export const selectedcustom = () => {
  return (
    <Field
      as="select"
      id="selectedOption"
      name="selectedOption"
      className="select select-bordered text-black w-full max-w-xs mt-5"
    >
      <option value="-1">Select screen usage (any one)</option>
      <option value="Commercial">Commercial</option>
      <option value="Hybrid">Hybrid</option>
      <option value="Selfuse">Self use</option>
    </Field>
  )
}

interface IValue {
  mobileNo: string
  pin: string
}
interface RegValue {
  location: string
  selectedOption: string
}

export const CombinedComponent = () => {
  const data = useSelector((state: any) => state.validate)
  const Deviceid = deviceId

  const [accountId, setAccountId] = useState('')
  const [subAccountId, setSubAccountId] = useState('')
  const dispatch = useDispatch()

  const [isValidated, setIsValidated] = useState(false)
  const [isRegComplete, setIsRegComplete] = useState(false)

  const validationInitialValues: IValue = {
    mobileNo: '',
    pin: ''
  }

  const registrationInitialValues: RegValue = {
    location: '',
    selectedOption: ''
  }

  const validationSchema = Yup.object({
    mobileNo: Yup.string()
      .required('Mobile No is required')
      .matches(/^[0-9]+$/, 'Must be only digits')
      .min(10, 'Must be exactly 10 digits')
      .max(10, 'Must be exactly 10 digits'),
    pin: Yup.string().required('Pin is required')
  })

  const RegisterFormValidateSchema = Yup.object({
    location: Yup.string().required('location is required'),
    selectedOption: Yup.string().required('select screen usage')
  })

  const handleValidationSubmit = async (values: IValue) => {
    const payload = { MobileNumber: `${values.mobileNo}`, Pin: values.pin }
    console.log(payload)
    console.log(data)
    console.log(Deviceid)

    try {
      const api = 'ValidatePlayerCredential'
      toast.loading('Loading...', { duration: 4000, id: 'one' })
      console.log('underprocess')
      // console.log(window.api, 'checking') // Check if adConnect is defined
      // console.log(window.adConnect, 'checking') // Check if adConnect is defined
      // console.log(window.adConnect.apiCall, 'double ') // Check if apiCall is a function

      const response = await window.adConnect.apiCall(api, payload)
      if (response.success) {
        console.log('response from api call', response)
        console.log(response.success)

        toast.remove('one')
        toast.success('Validation successful', { duration: 5000 })
      }

      if (response.data[0].length !== 0) {
        setIsValidated(true)
        setAccountId(response.data[0].admediA_ACCT_ID)
        setSubAccountId(response.data[0].admediA_SUBACCT_ID)
        dispatch(setValidate(true))
      }
    } catch (error: any) {
      console.log('calling from Dooh error')

      toast.remove('one')
      toast.error('Please Enter Correct Credentials')
    }
  }

  // const handleRegistrationSubmit = async (values: RegValue) => {

  //   if (values.selectedOption) {
  //     switch (values.selectedOption) {
  //       case "Commercial":
  //         setCommFlg(true);
  //         break;
  //       case "Hybrid":
  //         setHybFlg(true);
  //         break;
  //       case "Selfuse":
  //         setSelfFlg(true);
  //         break;
  //       default:
  //     }
  //   }

  //   const payload = {
  //     device_id: DeviceId  ,
  //     accT_ID: parseInt(accountId),
  //     subaccT_ID: subAccountId ? subAccountId : 0,
  //     device_LOC: values.location,
  //     self_Use_Flg: selfFlg,
  //     hybrid_Use_Flg: HybFlg,
  //     commerciaL_Use_Flg: commFlg,

  //   };
  //   console.log(payload);

  //   try {
  //     const url = "RegisterSmartScreen";
  //     toast.loading("Loading...", { duration: 4000, id: "one" });
  //     const response = await window.adConnect.apiCall(url, payload);
  //     toast.remove("one");
  //     toast.success("Registration successful", { duration: 5000 });
  //     setIsValidated(false);
  //     setIsRegComplete(true);
  //     // console.log(response);
  //   } catch (error: any) {
  //     toast.remove("one");
  //     toast.error("Error during registration:");
  //     // console.log(error.message);
  //     // console.log(error.response.data);
  //     // console.log("calling from Dooh error");
  //     console.log(error);
  //   }
  // };
  const handleRegistrationSubmit = async (values: RegValue) => {
    let commFlg = false
    let hybFlg = false
    let selfFlg = false

    if (values.selectedOption) {
      switch (values.selectedOption) {
        case 'Commercial':
          commFlg = true
          break
        case 'Hybrid':
          hybFlg = true
          break
        case 'Selfuse':
          selfFlg = true
          break
        default:
          break
      }
    }

    const payload = {
      device_id: Deviceid,
      accT_ID: parseInt(accountId),
      subaccT_ID: subAccountId ? subAccountId : 0,
      device_LOC: values.location,
      self_Use_Flg: selfFlg,
      hybrid_Use_Flg: hybFlg,
      commerciaL_Use_Flg: commFlg
    }

    console.log(payload)

    try {
      const url = 'RegisterSmartScreen'
      toast.loading('Loading...', { duration: 4000, id: 'one' })
      const response = await window.adConnect.apiCall(url, payload)
      console.log(response)

      toast.remove('one')
      toast.success('Registration successful', { duration: 5000 })
      setIsValidated(false)
      setIsRegComplete(true)
     
    } catch (error: any) {
      toast.remove('one')
      toast.error('Device already Registered...')

      console.log(error)
    }
  }

  return (
    <div className="w-80 shadow border border-black rounded-xl p-4 my-4 flex flex-col">
      {isRegComplete && (
        <h1 className="text-lg text-green-600 pl-10 ">You are registered now...</h1>
      )}
      {!isValidated ? (
        <Formik
          initialValues={validationInitialValues}
          onSubmit={handleValidationSubmit}
          validationSchema={validationSchema}
        >
          <Form className="justify-center items-center  flex flex-col">
            <div className="my-4 gap-2 flex flex-col">
              <Field
                type="Mobile"
                id="mobileNo"
                name="mobileNo"
                placeholder="Enter Mobile No."
                className="input input-bordered w-full max-w-xs text-black"
              />
              <ErrorMessage name="mobileNo" className="text-red-500 text-sm" component="div" />
              <Field
                type="password"
                id="pin"
                name="pin"
                placeholder="Pin"
                
                className="input input-bordered w-full max-w-xs text-black"
              />
              <ErrorMessage name="pin" className="text-red-500 text-sm" component="div" />
            </div>
            <Button title="Validate Credential" className="bg-orange-400" />
            {false && <TextLoader text="validating.." isloading={false} />}
          </Form>
        </Formik>
      ) : (
        <>
        
          <div className="flex justify-between">
            <h5 className="flex gap-4 text-primary-ADCONNECTRED">
              Account id: <p className='text-black'>{accountId ? `${accountId}` : 'N/a'}</p>
            </h5>
            <p className='text-primary-ADCONNECTRED'>Sub Account: {subAccountId && `${subAccountId}`}</p>
          </div>
          <Formik
            initialValues={registrationInitialValues}
            validationSchema={RegisterFormValidateSchema}
            onSubmit={handleRegistrationSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="w-full ">
                <div className="flex flex-col mt-4">
                  <Field
                    type="text"
                    name="location"
                    placeholder="Enter Location"
                    className="input input-bordered text-black input-sm w-full max-w-xs"
                  />
                  <ErrorMessage name="location" className="text-red-500 text-sm" component="div" />
                </div>
                <div className="flex flex-col">
                  <Field
                    as="select"
                    id="selectedOption"
                    name="selectedOption"
                    component={selectedcustom}
                    className="text-black"
                    
                  />
                  <ErrorMessage
                    name="selectedOption"
                    className="text-red-500 text-sm"
                    component="div"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-outline bg-orange-400 w-24 my-12"
                  disabled={isSubmitting}
                >
                  Register
                </button>
                {isSubmitting && <TextLoader text="Wait a few seconds" isloading={true} />}
              </Form>
            )}
          </Formik>
        </>
      )}
    </div>
  )
}
