import { useEffect, useRef } from 'react';
import ReactPlayer from 'react-player';
import { useLocation, useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

export const CartoonHomePage = (props: any) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Ref for the ReactPlayer
  const playerRef = useRef<ReactPlayer>(null);

  // Safely extract product from location.state
  const product = location.state?.product;

  // Scroll to the top when the component mounts
  useEffect(() => {
    window.scrollTo(0, 0); // Ensure the page scrolls to the top
  }, []);

  // Redirect if product is not available
  useEffect(() => {
    console.log('props Data', props);
    if (!product) {
      console.warn('No product data found. Redirecting...');
      navigate('/ADConnectHome'); // Redirect to a fallback route
    } else {
      console.log('Product URL:', product.url);

      // Focus on the video player
      if (playerRef.current) {
        const playerElement = playerRef.current.getInternalPlayer(); // Access the actual DOM node
        if (playerElement && playerElement.focus) {
          playerElement.focus(); // Focus the player
        }
      }
    }
  }, [product, navigate]);

  if (!product) {
    return <p>Loading...</p>; // Fallback content while redirecting
  }

  return (
    <div className="flex flex-col py-5 px-5 h-full ">
      {/* Back Button */}
      <div className="flex flex-row justify-between items-center mb-4">
        <button
          onClick={() => navigate(-1)} // Navigate back to the previous page
          className="text-primary-ADCONNECTRED hover:underline hover:scale-105 transition duration-300"
        >
          <ArrowBackIcon fontSize="small" />
          Back
        </button>
        <h1 className="text-xl font-bold">{product.title}</h1>
      </div>

      {/* Video Player */}
      <div className="h-[700px] w-full">
        <ReactPlayer
          ref={playerRef} // Attach the ref to ReactPlayer
          url={product.url}
          controls
          width="100%"
          height="100%"
          className="rounded shadow-lg"
          playing
        />
      </div>
    </div>
  );
};
