import VisitorLogForm from "./VisitorLogForm";
import oauImage from "../assets/oau_logo.png";

function VisitorLog() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-orange-50">
      <main className="mx-auto flex w-full max-w-xl flex-col items-center px-4 py-6 sm:py-10">
        <header className="flex flex-col items-center gap-1 text-center">
          <img src={oauImage} alt="OAU logo" className="size-16 sm:size-20" />
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-green-700">
            E-Learning Lab: Visitor Log
          </h1>
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-500">
            Self Service
          </p>
          <p className="mt-2 text-base text-gray-700">
            Welcome to <span className="font-bold text-red-700">UNISA</span> e-learning lab
          </p>
          <p className="text-sm sm:text-base text-gray-600">
            Please complete the form and submit to register your visit.
          </p>
        </header>
        <VisitorLogForm />
      </main>
    </div>
  );
}
export default VisitorLog;
