// reducers/AuthSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { resetState } from '../actions/resetAction';

export interface AuthSliceState {
  IsClientCloudTVregister: boolean;
  loginData: Record<string, any> | null;
  linkedDeviceStatusData: Record<string, any> | null;
  screenId: string;
  ipAddress: string;
  deviceStatusData: Record<string, any> | null;
}

const initialState: AuthSliceState = {
  IsClientCloudTVregister: false,
  loginData: null,
  linkedDeviceStatusData: null,
  screenId: '',
  ipAddress: '',
  deviceStatusData: null,
};

const AuthSlice = createSlice({
  name: 'Auth',
  initialState,
  reducers: {
    setCloudeTvRegistrationFlg: (state, action: PayloadAction<boolean>) => {
      state.IsClientCloudTVregister = action.payload;
    },
    setScreenId: (state, action: PayloadAction<string>) => {
      state.screenId = action.payload;
    },
    setLoginData: (state, action: PayloadAction<Record<string, any> | null>) => {
      state.loginData = action.payload;
    },
    setLinkedDeviceStatusData: (state, action: PayloadAction<Record<string, any> | null>) => {
      state.linkedDeviceStatusData = action.payload;
    },
    setIpAddress: (state, action: PayloadAction<string>) => {
      state.ipAddress = action.payload;
    },
    setDeviceStatusData: (state, action: PayloadAction<Record<string, any> | null>) => {
      state.deviceStatusData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(resetState, (state) => {
      // Preserve ipAddress and deviceStatusData while resetting the rest
      return {
        ...initialState,
        ipAddress: state.ipAddress,
        deviceStatusData: state.deviceStatusData,
        linkedDeviceStatusData: state.deviceStatusData
      };
    });
  },
});

export const {
  setCloudeTvRegistrationFlg,
  setScreenId,
  setLoginData,
  setLinkedDeviceStatusData,
  setIpAddress,
  setDeviceStatusData,
} = AuthSlice.actions;

export default AuthSlice.reducer;
