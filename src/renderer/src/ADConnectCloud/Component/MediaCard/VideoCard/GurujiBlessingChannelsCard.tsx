
import { useNavigate } from 'react-router-dom';

export const GurujiBlessingChannelsCard = (props: any) => {
    const navigate = useNavigate();
  return (  
    <div className="bg-gray-900 w-[250px] h-[200px] flex flex-col overflow-hidden rounded-lg shadow-md" onClick={() => {navigate(`/ADConnectHome/GurujiBlessings/GurujiSubChannels`);}}>
      {/* Image container */}
      <div className="w-full h-[160px] overflow-hidden">
        <img
          src={props.product.uri}
          alt={props.product.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Title container */}
      <div className="flex items-center justify-center h-[40px] bg-primary-ADCONNECTRED  px-2">
        <h1 className="text-white text-sm font-medium text-center truncate">
          {props.product.title}
        </h1>
      </div>
    </div>
  );
};
