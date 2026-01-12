import { useState } from 'react';
import { HMSPrebuilt } from '@100mslive/roomkit-react';
import { setIsSidebarVisible } from '@renderer/Security/reducers/ValidateSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

function VedioConfrenshRoom() {
    const dispatch = useDispatch()
    const navigate = useNavigate();
    const [roomCode, setRoomCode] = useState('');
    const [isRoomCodeSubmitted, setIsRoomCodeSubmitted] = useState(false);

    const handleJoinRoom = () => {

        if (roomCode.trim()) {
            setIsRoomCodeSubmitted(true);
        } else {
            alert('Please enter a valid room code');
        }
    };

    const handleLeaveRoom = () => {

        setIsRoomCodeSubmitted(false); // Reset state to go back to input screen
        setRoomCode(''); // Optional: Clear room code if needed
    };
    const handleGoBack = () => {
        console.log("clicked")

        navigate('/linkDeviceWithMasterApp')
        dispatch(setIsSidebarVisible(true))

    }
    return (
        <div style={{ height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            {!isRoomCodeSubmitted ? (
                <div className='relative w-screen h-screen justify-center flex flex-col'>
                    <div className="absolute top-2   flex left-5  "><ArrowBackIcon fontSize="medium" onClick={handleGoBack} className="hover:text-primary-ADCONNECTRED hover:cursor-pointer hover:animate-scale  transition-all" /></div>

                    <div style={{ textAlign: 'center' }}>
                        <h1>Enter Room Code</h1>
                        <input
                            type="text"
                            value={roomCode}
                            onChange={(e) => setRoomCode(e.target.value)}
                            placeholder="Enter Room Code"
                            style={{
                                padding: '10px',
                                fontSize: '16px',
                                width: '300px',
                                marginBottom: '10px',
                            }}
                        />
                        <br />
                        <button
                            onClick={handleJoinRoom}
                            style={{
                                padding: '10px 20px',
                                fontSize: '16px',
                                backgroundColor: '#007BFF',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                            }}
                        >
                            Join Room
                        </button>
                    </div>
                </div>
            ) : (
                <HMSPrebuilt
                    roomCode={roomCode}

                    onLeave={handleLeaveRoom} // Handle leave event



                />
            )}
        </div>
    );
}

export default VedioConfrenshRoom;
