import axios from "axios";

const BaseUrl = "http://www.shripatigroup.com/ADMedia/api/ADMedia/";

export const postCall = async (api: string, payload: any) => {
  const Api = `${BaseUrl}${api}`;
  console.log(Api);
  try {
    const response = await axios.post(Api, payload);
    return response;
  } catch (error) {
    console.log("Try bloack of main api called");
    
    return error;
  }
};
