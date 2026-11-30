import { useCallback, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api";
import { LABS_BY_PROVINCE, labLabel } from "../labs";
import {
  CELLPHONE_OPTIONAL_CATEGORIES,
  validateCellphone,
  validateSaId,
} from "../validation";
import SuccessModal from "./SuccessModal";

const EMPTY_DETAILS = {
  visitor_name: "",
  student_number: "",
  sace_number: "",
  id_number: "",
  cellphone_number: "",
  purpose: "",
};

const inputBase =
  "block w-full h-12 rounded-xl border bg-white px-4 text-base text-gray-900 placeholder:text-gray-400 " +
  "focus:outline-none focus:ring-4 transition-colors";

function inputClass(hasError) {
  return `${inputBase} ${
    hasError
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-gray-300 focus:border-green-600 focus:ring-green-100"
  }`;
}

/** Label + input slot + error message, wired up for screen readers. */
function Field({ id, label, required, optional, error, hint, className = "", children }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium text-gray-800">
        {label}
        {required && <span className="ml-0.5 text-red-600" aria-hidden="true">*</span>}
        {optional && <span className="ml-1 text-xs font-normal text-gray-500">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-gray-500">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-red-600">
          {error.message}
        </p>
      )}
    </div>
  );
}

function VisitorLogForm() {
  const [welcome, setWelcome] = useState(null); // { visitorName, labName }
  const [serverError, setServerError] = useState(null);
  const formTop = useRef(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { category: "UNISA Student", lab_name: "" },
    shouldUnregister: true,
  });

  const selectedCategory = watch("category");
  const isUnisaStudent = selectedCategory === "UNISA Student";
  const isEducator = selectedCategory === "Educator";
  const cellphoneOptional = CELLPHONE_OPTIONAL_CATEGORIES.includes(selectedCategory);

  const aria = (name) => ({
    "aria-invalid": errors[name] ? "true" : "false",
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  async function onSubmit(data) {
    setServerError(null);
    try {
      await api.post("/opelss/api/v1/visitors/", data, {
        headers: { "Content-Type": "application/json" },
      });

      // Clear personal details (shared device); keep category and lab for the next visitor.
      reset({ ...EMPTY_DETAILS, category: data.category, lab_name: data.lab_name });
      setWelcome({ visitorName: data.visitor_name.trim(), labName: labLabel(data.lab_name) });
    } catch (error) {
      const body = error.response?.data;
      let focused = false;
      // Show the backend's per-field messages next to the matching inputs.
      for (const [field, message] of Object.entries(body?.errors ?? {})) {
        setError(field, { type: "server", message }, { shouldFocus: !focused });
        focused = true;
      }
      setServerError(
        body?.errors
          ? "Please correct the highlighted fields."
          : body?.message || "We could not register your visit. Please check your connection and try again.",
      );
      if (!focused) formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const closeWelcome = useCallback(() => {
    setWelcome(null);
    // Ready for the next visitor: back to the top, cursor in the first field.
    setTimeout(() => {
      document.getElementById("visitor_name")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  }, []);

  return (
    <>
      <form
        ref={formTop}
        noValidate
        onSubmit={handleSubmit(onSubmit, () => setServerError(null))}
        className="mt-6 w-full rounded-3xl bg-white p-5 shadow-lg ring-1 ring-gray-100 sm:p-8 scroll-mt-4"
      >
        {serverError && (
          <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {serverError}
          </div>
        )}

        <div className="flex flex-col gap-5">
          <Field id="visitor_name" label="Full name" required error={errors.visitor_name}>
            <input
              id="visitor_name"
              type="text"
              autoComplete="name"
              autoFocus
              className={inputClass(errors.visitor_name)}
              {...aria("visitor_name")}
              {...register("visitor_name", {
                required: "Please enter your full name.",
                validate: (v) => v.trim().length > 0 || "Please enter your full name.",
                maxLength: { value: 120, message: "Name is too long." },
              })}
            />
          </Field>

          <Field id="category" label="Category" required error={errors.category}>
            <select
              id="category"
              className={inputClass(errors.category)}
              {...register("category", { required: "Please choose a category." })}
            >
              <option value="UNISA Student">UNISA Student</option>
              <option value="Educator">Educator</option>
              <option value="Learner">Learner</option>
              <option value="Other">Other</option>
            </select>
          </Field>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {isUnisaStudent && (
              <Field id="student_number" label="Student number" required error={errors.student_number}>
                <input
                  id="student_number"
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  placeholder="8 digits"
                  className={inputClass(errors.student_number)}
                  {...aria("student_number")}
                  {...register("student_number", {
                    required: "Student number is required.",
                    pattern: { value: /^\d{8}$/, message: "Student number must be exactly 8 digits." },
                  })}
                />
              </Field>
            )}

            {isEducator ? (
              <Field id="sace_number" label="SACE number" required error={errors.sace_number}>
                <input
                  id="sace_number"
                  type="text"
                  inputMode="numeric"
                  maxLength={8}
                  placeholder="8 digits"
                  className={inputClass(errors.sace_number)}
                  {...aria("sace_number")}
                  {...register("sace_number", {
                    required: "SACE number is required for educators.",
                    pattern: { value: /^\d{8}$/, message: "SACE number must be exactly 8 digits." },
                  })}
                />
              </Field>
            ) : (
              <Field id="id_number" label="SA ID number" required error={errors.id_number}>
                <input
                  id="id_number"
                  type="text"
                  inputMode="numeric"
                  maxLength={13}
                  autoComplete="off"
                  placeholder="13 digits"
                  className={inputClass(errors.id_number)}
                  {...aria("id_number")}
                  {...register("id_number", {
                    required: "ID number is required.",
                    validate: validateSaId,
                  })}
                />
              </Field>
            )}

            <Field
              id="cellphone_number"
              label="Cellphone number"
              required={!cellphoneOptional}
              optional={cellphoneOptional}
              error={errors.cellphone_number}
              className={isUnisaStudent ? "sm:col-span-2" : ""}
            >
              <input
                id="cellphone_number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="082 123 4567"
                className={inputClass(errors.cellphone_number)}
                {...aria("cellphone_number")}
                {...register("cellphone_number", {
                  validate: (value) => validateCellphone(value, selectedCategory),
                })}
              />
            </Field>
          </div>

          <Field id="purpose" label="Purpose of visit" required error={errors.purpose}>
            <textarea
              id="purpose"
              rows={3}
              placeholder="e.g. Assistance with applications"
              className={`${inputClass(errors.purpose)} h-auto py-3`}
              {...aria("purpose")}
              {...register("purpose", {
                required: "Please tell us the purpose of your visit.",
                minLength: { value: 3, message: "Please give a little more detail." },
                maxLength: { value: 400, message: "Please keep it under 400 characters." },
              })}
            />
          </Field>

          <Field id="lab_name" label="Lab" required error={errors.lab_name}>
            <select
              id="lab_name"
              className={inputClass(errors.lab_name)}
              {...aria("lab_name")}
              {...register("lab_name", { required: "Please select the lab you are visiting." })}
            >
              <option value="" disabled>
                Select your lab…
              </option>
              {Object.entries(LABS_BY_PROVINCE).map(([province, labs]) => (
                <optgroup key={province} label={province}>
                  {labs.map((lab) => (
                    <option key={lab.value} value={lab.value}>
                      {lab.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </Field>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-green-700 text-base font-semibold text-white shadow-sm transition-colors hover:bg-green-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-300 disabled:cursor-not-allowed disabled:bg-green-400"
        >
          {isSubmitting && (
            <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
          )}
          {isSubmitting ? "Registering…" : "Register my visit"}
        </button>
        <p className="mt-3 text-center text-xs text-gray-500">
          Fields marked <span className="text-red-600">*</span> are required. Your ID number is stored securely.
        </p>
      </form>

      {welcome && (
        <SuccessModal visitorName={welcome.visitorName} labName={welcome.labName} onClose={closeWelcome} />
      )}
    </>
  );
}

export default VisitorLogForm;
