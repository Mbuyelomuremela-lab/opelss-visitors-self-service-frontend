import { useEffect, useRef } from "react";

const AUTO_CLOSE_SECONDS = 8;

/** Pop-up shown after a successful registration. Closes on Done, Escape, backdrop or after 8s. */
function SuccessModal({ visitorName, labName, onClose }) {
  const doneButton = useRef(null);

  useEffect(() => {
    doneButton.current?.focus();
    const timer = setTimeout(onClose, AUTO_CLOSE_SECONDS * 1000);
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-[fadeIn_150ms_ease-out]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        aria-describedby="success-message"
        className="w-full max-w-sm rounded-3xl bg-white p-6 sm:p-8 text-center shadow-2xl animate-[popIn_200ms_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100">
          <svg viewBox="0 0 24 24" className="size-9 text-green-600" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 id="success-title" className="text-2xl font-bold text-green-700">
          Success
        </h2>
        <div id="success-message" className="mt-3 space-y-1 text-gray-700">
          <p className="text-base">
            Welcome to <span className="font-semibold text-gray-900">{labName}</span>,
          </p>
          <p className="text-xl font-bold text-gray-900 break-words">{visitorName}</p>
          <p className="pt-2 text-base text-orange-600 font-medium">Enjoy your visit!</p>
        </div>
        <button
          ref={doneButton}
          type="button"
          onClick={onClose}
          className="mt-6 h-12 w-full rounded-full bg-green-700 text-base font-semibold text-white hover:bg-green-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
        >
          Done
        </button>
        <p className="mt-3 text-xs text-gray-400">This message closes automatically.</p>
      </div>
    </div>
  );
}

export default SuccessModal;
