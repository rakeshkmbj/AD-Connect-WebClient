import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface AdConnctTvState {
  IsClientCloudTVregister: boolean

  screenId: ''
  deviceId:''
}

// Your existing slice code
const AdConnectTvSlice = createSlice({
  name: 'AdConnectTv',
  initialState: {
    IsClientCloudTVregister: false,
    screenId: ''
  } as AdConnctTvState,
  reducers: {
    setCloudeTvRegistrationFlg: (state, action: PayloadAction<boolean>) => {
      state.IsClientCloudTVregister = action.payload
    },
    setScreenId: (state: any, action: any) => {
      state.screenId = action.payload
    },
    setDeviceId:(state:any,action:any)=>{
        state.deviceId = action.payload;
    }
  }
})

export const { setCloudeTvRegistrationFlg, setScreenId,setDeviceId } = AdConnectTvSlice.actions

export default AdConnectTvSlice.reducer
