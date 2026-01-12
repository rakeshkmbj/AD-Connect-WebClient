import internetError from '../../assets/internetlost/internetlost2.jpg';

const InternetErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-6 bg-black p-4">
      <img
        src={internetError}
        alt="Internet Error"
        className="w-full max-w-xs opacity-20 sm:max-w-sm md:max-w-md lg:max-w-lg h-auto animate-pulse  transition-all border-black border rounded-md"
      />
      <h1 className="sm:text-sm md:text-2xl text-primary-ADCONNECTRED font-semibold text-center">
        Oops! You seem to be offline.
      </h1>
      <p className="text-gray-600 text-center">
        Please check your internet connection and try again.
      </p>
    </div>
  );
};

export default InternetErrorPage;
