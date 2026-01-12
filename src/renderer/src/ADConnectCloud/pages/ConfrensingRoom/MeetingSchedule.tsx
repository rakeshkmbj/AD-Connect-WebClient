import logo from '../../assets/logo/logo.jpeg';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from "react-router-dom";
import { Button } from "@renderer/ui/Button";
import meetingschedule from '../../assets/meetingschdule.jpg';
import arrowicon from '../../assets/icons/right-arrow.png';
import { useState, useEffect } from 'react';
import clsx from 'clsx';

function MeetingSchedule() {
  const navigate = useNavigate();
  const [isColumn, setIsColumn] = useState(false);

  const handleGoBack = () => {
    navigate('/landingPage');
  };

  const HandleEnterInRoom = () => {
    navigate('/MeetingSchedule/Conference');
  };

  // Sample meeting data; replace this with API data later.
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      date: '2023-01-01',
      meetName: 'Team Standup',
      time: '10:00 ',
      am: 'Yes',
      pm: '',
      timeZone: 'IST',
      subject: 'Daily Sync',
      chName: 'Micro'
    },
    {
      id: 2,
      date: '2023-01-02',
      meetName: 'Client Call',
      time: '02:00 ',
      am: '',
      pm: 'Yes',
      timeZone: 'IST',
      subject: 'Project Discussion',
      chName: 'AI Expert'
    },
    {
      id: 3,
      date: '2023-01-03',
      meetName: 'Product Review',
      time: '11:00 ',
      am: 'Yes',
      pm: '',
      timeZone: 'IST',
      subject: 'Feature Update',
      chName: 'Follow Up Meet'
    },
  ]);



  // Change layout based on window width
  useEffect(() => {
    const handleResize = () => {
      setIsColumn(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="bg-gray-900 min-h-screen   text-white flex flex-col">
      {/* Navbar Section */}
      <div className="w-full bg-black border-b border-gray-700 h-16 flex items-center px-5 fixed top-0 z-50">
        <ArrowBackIcon
          fontSize="large"
          onClick={handleGoBack}
          className="text-white hover:text-yellow-500 cursor-pointer transition-all"
        />
        <img src={logo} alt="logo" className="w-9 md:w-11 h-9 rounded-sm ml-4" />
        <h1 className="font-bold font-mono text-yellow-400 text-xl ml-4">
          Face-Connect
        </h1>
      </div>

      {/* Page Section */}
      <div className="flex-1 flex  items-start flex-col md:flex-row pt-20 gap-8 overflow-auto px-2 md:px-20">
        {/* Visual Section */}
        <div className={clsx(
          "flex  justify-center items-center gap-3 transition-all duration-300",
          isColumn ? "flex-col" : "flex-row"
        )}>
          <img
            src={meetingschedule}
            alt="Meeting Schedule"
            className="w-[250px] h-[150px] md:w-[300px] md:h-[200px] rounded-sm shadow-md"
          />
          <img
            src={arrowicon}
            alt="arrow icon"
            className={clsx(
              "w-[40px] h-[40px] md:w-[50px] md:h-[50px] transition-transform duration-300",
              isColumn ? "rotate-90" : "rotate-0"
            )}
          />
        </div>

        {/* Meeting Schedule Table */}
        <div className="overflow-auto w-full">
          <table className="border-collapse border border-gray-700 w-full text-sm md:text-base">
            <thead>
              <tr className="bg-gray-800 font-semibold text-gray-300">
                <th className="border border-gray-700 p-2">S.#</th>
                <th className="border border-gray-700 p-2">Date</th>
                <th className="border border-gray-700 p-2">Meet Name</th>
                <th className="border border-gray-700 p-2">Time</th>
                <th className="border border-gray-700 p-2">AM</th>
                <th className="border border-gray-700 p-2">PM</th>
                <th className="border border-gray-700 p-2">Time Zone</th>
                <th className="border border-gray-700 p-2">Subject</th>
                <th className="border border-gray-700 p-2">Ch. Name</th>
                <th className="border border-gray-700 p-2">Action</th>
              </tr>
            </thead>
            <tbody className="bg-gray-900 text-white">
              {meetings.map((meeting, index) => (
                <tr key={meeting.id} className="hover:bg-gray-800 transition-colors">
                  <td className="border border-gray-700 p-2 text-center">{index + 1}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.date}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.meetName}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.time}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.am}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.pm}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.timeZone}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.subject}</td>
                  <td className="border border-gray-700 p-2 text-center">{meeting.chName}</td>
                  <td className="border border-gray-700 p-2 text-center">
                    <Button title="Enter In Room" onClick={HandleEnterInRoom} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default MeetingSchedule;
