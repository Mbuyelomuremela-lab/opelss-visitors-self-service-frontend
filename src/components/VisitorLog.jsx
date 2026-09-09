import VisitorLogForm from "./VisitorLogForm";
import oauImage from "../assets/oau_logo.png";

function VisitorLog() {
  return (
    <div className="w-full md:max-w-[500px] min-h-screen flex flex-col gap-2 px-6 py-4 mx-auto items-center justify-center overflow-x-hidden ">
      <div className="size-20">
        <img src={oauImage} alt="oau logo image" className="" />
      </div>
      <h1 className="text-xl md:text-lg font-bold text-green-700 text-center">
        E-Learning Lab: Visitor Log
      </h1>
      <h2 className="text-md md:text-sm font-semibold text-orange-500 text-center">
        Self Service
      </h2>
      <p className="text-md md:text-sm font-normal">
        Welcome to{" "}
        <span className="text-lg md:text-md text-red-700 font-bold">UNISA</span>{" "}
        e-learning lab
      </p>
      <p className="text-lg md:text-sm text-center">
        Please complete the form, and submit to self register yourself for a
        visit!
      </p>
      <VisitorLogForm />
    </div>
  );
}
export default VisitorLog;
