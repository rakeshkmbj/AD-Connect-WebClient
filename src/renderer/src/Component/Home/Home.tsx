

import LogoImg from '../../assets/Logo/logo.jpeg'
export const Home = () => {
  return (
    <div className="flex-1 flex justify-center h-screen w-screen items-center flex-col transition-all bg-white">
      <img
        src={LogoImg}
        alt="Company Logo"
        className="w-28 bg-cover md:w-40 lg:w-60 rounded transition-all"
      />
      <p className="p-4 text-sm font-medium md:text-xl  lg:text-2xl">
        India's First Integrated DOOH & TV on Cloud 
      </p>
    </div>
  );
};
