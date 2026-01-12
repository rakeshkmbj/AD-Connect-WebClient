import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface ValidateState {
  DeviceUUID: string
  IsClientCloudTVregister: boolean
  name: string
  isValidated: boolean
  isSidebarVisible: boolean
}

// Your existing slice code
const validateSlice = createSlice({
  name: 'validate',
  initialState: {
    DeviceUUID: '',
    IsClientCloudTVregister: false,
    isSidebarVisible: true,
    name: '',
    isValidated: false
  } as ValidateState,
  reducers: {
    setDeviceUuId: (state, action: PayloadAction<string>) => {
      state.DeviceUUID = action.payload
      console.log('Device UUID set:', state.DeviceUUID)
    },
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload
    },
    setValidate: (state, action: PayloadAction<boolean>) => {
      state.isValidated = action.payload
    },
    setCloudeTvRegistrationFlg: (state, action: PayloadAction<boolean>) => {
      state.IsClientCloudTVregister = action.payload
    },
    setIsSidebarVisible: (state, action: PayloadAction<any>) => {
      state.isSidebarVisible = action.payload
    }
    
  }
})

export const { setDeviceUuId, setName, setValidate,setIsSidebarVisible } =
  validateSlice.actions

export default validateSlice.reducer
