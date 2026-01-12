import logoimage from "../assets/logo/logo.jpeg";
import { useEffect, useState } from "react";
import { Button } from "@renderer/ui/Button";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from "react-router-dom";
import faceConnectImage from "../assets/faceconnect.jpg";
import faceConnnectliveImage from '../assets/faceConnectLive.jpg'
import { setIsSidebarVisible } from "@renderer/Security/reducers/ValidateSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import ListData from "@renderer/ui/ListData";
import { Skeleton } from "@mui/material"; // Import MUI Skeleton

function LandingPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isVerticalSelected, setIsVerticalSelected] = useState(false);
    const [selectedVertical, setSelectedVertical] = useState(-1);
    const [productLineData, setProductLineData] = useState([]);
    const [isLoading, setIsLoading] = useState(true); // Loading state

    const fetchProductLine = async () => {
        setIsLoading(true);
        try {
            const endpoint = `DisplayPrdctLine/${262}`;
            const response = await window.adConnect.getCall(endpoint);
            setProductLineData(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false); // Stop loading after data is fetched
        }
    };

    useEffect(() => {

        fetchProductLine();
        
    }, []);

    const handleGoBack = () => {
        navigate('/linkDeviceWithMasterApp');
        dispatch(setIsSidebarVisible(true));
    };

    const HandleTvLogin = (value: any) => {
        console.log(value);
        if (!isVerticalSelected) {
            toast.error('Please Select The Product Line');
            return;
        }
        if (value === 9578) {
            navigate('/ADConnectHome');
        }
    };

    const HandleVerticalChange = (value: any) => {
        setSelectedVertical(value);
        setIsVerticalSelected(true);
    };

    return (
        <div className="relative h-screen bg-black flex flex-col items-center sm:pt-[3%] pt-[10%] overflow-scroll">
            <div className="absolute top-2 flex left-5">
                <ArrowBackIcon
                    fontSize="large"
                    onClick={handleGoBack}
                    className="hover:text-primary-ADCONNECTRED hover:cursor-pointer hover:animate-scale transition-all"
                />
            </div>

            {/* Header Section */}
            <div className="flex flex-row items-center justify-center gap-3">
                <img src={logoimage} alt="logo" className="w-16 rounded-sm" />
                <h1 className="text-4xl lg:text-6xl font-lemon text-white relative inline-block">
                    <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
                        One TV One World
                    </span>
                </h1>
            </div>

            {/* Main Content Section */}
            <div className="flex flex-col items-center justify-center md:flex-row sm:gap-15 gap-20 mt-16">
                {/* Ad-Connect FaceLive Section */}
                <div className="relative w-[350px] p-5 h-56 border-2 border-gray-400 rounded-lg">
                    <h2 className="text-white text-lg font-bold text-center mb-2 underline absolute left-1 -top-8">
                        AD-Connect Live
                    </h2>
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center rounded-md">
                        <img src={faceConnnectliveImage} alt="Face Connect" className="w-full h-full rounded" />
                    </div>
                    <div className="pl-12 absolute -bottom-9 flex justify-center">
                        <Button
                            title="Enter"
                            className="bg-orange-500 text-white w-32 py-4 rounded-md font-bold border-4 border-yellow-400 shadow-md"
                        />
                    </div>
                </div>

                {/* TV Platform Section */}
                <div className="relative w-[350px] p-5 h-[300px] border-2 border-gray-400 rounded-lg">
                    <h2 className="text-white text-lg font-bold text-center mb-2 underline absolute left-1 -top-8">
                        TV Platform
                    </h2>

                    <p className="text-white text-center font-mono font-bold">Select a product line</p>

                    <div>
                        {productLineData.length > 0 && !isLoading ? (
                            <ListData productLine={productLineData} onChange={HandleVerticalChange} selectedItem={selectedVertical} />
                        ) : (
                            // Show Skeleton while loading data
                            <div className="flex flex-col  rounded ">
                            <Skeleton variant="rounded" animation="pulse" width="100%" height={40}  className="my-2 border bg-red-200 border-primary-ADCONNECTRED" />
                            <Skeleton variant="rounded" width="100%" height={40} className="my-2 border bg-gray-500  border-primary-ADCONNECTRED" />
                            <Skeleton variant="rounded" width="100%" animation="pulse" height={40} className="my-2 border bg-gray-500 border-primary-ADCONNECTRED" />
                            <Skeleton variant="rounded" width="100%" height={40} className="my-2 border bg-gray-500  border-primary-ADCONNECTRED" />
                          
                          </div>
                           
                        )}
                    </div>

                    <div className="pl-12 absolute -bottom-9 flex justify-center">
                        <Button
                            title="Enter"
                            onClick={() => HandleTvLogin(selectedVertical)}
                            className="bg-orange-500 text-white w-32 py-4 rounded-md font-bold border-4 border-yellow-400 shadow-md"
                        />
                    </div>
                </div>

                {/* Face-Connect Section */}
                <div className="relative w-[350px] p-5 border-2 h-56 border-gray-400 rounded-lg flex flex-col items-center">
                    <h2 className="text-white text-lg font-bold text-center mb-2 absolute -top-8 left-1 underline">
                        Face-Connect Platform
                    </h2>
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center rounded-md">
                        <img src={faceConnectImage} alt="Face Connect" className="w-full h-full rounded" />
                    </div>
                    <div className="absolute -bottom-9 flex justify-center">
                        <Button
                            title="Enter"
                            onClick={() => navigate("/MeetingScheedule")}
                            className="bg-orange-500 text-white w-32 py-4 rounded-md font-bold border-4 border-yellow-400 shadow-md"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LandingPage;
