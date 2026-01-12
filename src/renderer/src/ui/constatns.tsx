

import { v4 as uuidv4 } from "uuid";

export const imgURL = 'http://www.shripatigroup.com/'
const fetchDeviceId = () => {
    let id =  localStorage.getItem('device_id')
    if (!id) {
      id = uuidv4()
      localStorage.setItem('device_id', id)
    }
    return id
  }

export const  deviceId = fetchDeviceId();



  
