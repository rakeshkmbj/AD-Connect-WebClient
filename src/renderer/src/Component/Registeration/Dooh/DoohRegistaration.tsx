

import { CombinedComponent } from "../Form/DoohValidate";

export const DoohRegistaration = () => {
  return (
    <div className=" w-screen h-screen bg-white ">
      {/* navhead */}
      <div className="navbar bg-slate-50 flex justify-center items-center border">
        <p className="sm:text-lg md:text-xl lg:text-2xl text-black font-bold ">
          Register DOOH Screen
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:my-28  items-center justify-evenly  ">
        <div className=" ">
          <CombinedComponent />
        </div>
      </div>
    </div>
  );
};
