import { useForm } from "react-hook-form";
import api from "../api";
import { useState } from "react";

function VisitorLogForm() {
  const [results, setResults] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      category: "UNISA Student",
    },
    shouldUnregister: true,
  });

  const selectedCategory = watch("category");
  const isUnisaStudent = selectedCategory === "UNISA Student";

  async function onsubmit(data) {
    try {
      const config = {
        headers: {
          "Content-Type": "application/json",
        },
      };

      const response = await api.post("/opelss/api/v1/visitors/", data, config);

      console.log({
        message: response.data.message,
        visitor: response.data.response.visitor_name,
      });

      setResults({
        message: response.data.message,
      });
    } catch (error) {
      console.log(`error: ${error.message}`);
    }
  }

  return (
    <form
      className="flex-grow flex flex-col gap-5 mt-10 items-center"
      onSubmit={handleSubmit(onsubmit)}
    >
      <div className="flex flex-col gap-2 justify-center w-full">
        <label htmlFor="fullname" className="text-lg md:text-md font-light">
          Visitor Name
        </label>
        <input
          type="text"
          id="fullname"
          className="w-full border border-blue-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-xl"
          {...register("visitor_name", {
            required: "Visitor name is required!",
          })}
        />
        {errors.visitor_name && (
          <p className="text-md md:text-sm font-medium text-center text-red-300">
            {errors.visitor_name.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2 justify-center w-full">
        <label htmlFor="category" className="text-lg md:text-md font-light">
          Category
        </label>
        <select
          id="category"
          className="w-full border border-blue-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-xl"
          {...register("category", {
            required: "Category is required!",
          })}
        >
          <option value="UNISA Student">UNISA Student</option>
          <option value="Educator">Educator</option>
          <option value="Learner">Learner</option>
          <option value="Other">Other</option>
        </select>
        {errors.category && (
          <p className="text-md md:text-sm font-medium text-center text-red-300">
            {errors.category.message}
          </p>
        )}
      </div>
      {isUnisaStudent ? (
        <div className="flex flex-col gap-2 justify-center w-full">
          <label
            htmlFor="studentnumber"
            className="text-lg md:text-md font-light"
          >
            Student Number
          </label>
          <input
            type="text"
            id="studentnumber"
            className="w-full border border-blue-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-xl"
            {...register("student_number", {
              required: "Student number is required!",
              minLength: {
                value: 8,
                message: "Student number must be 8 digits long!",
              },
              maxLength: {
                value: 8,
                message: "Student number must be 8 digits long!",
              },
            })}
          />
          {errors.student_number && (
            <p className="text-md md:text-sm font-medium text-center text-red-300">
              {errors.student_number.message}
            </p>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-2 justify-center w-full">
          <label
            htmlFor="cellphonenumber"
            className="text-lg md:text-md font-light"
          >
            Cellphone Number
          </label>
          <input
            type="text"
            id="cellphonenumber"
            className="w-full border border-blue-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-xl"
            {...register("cellphone_number", {
              required: "Cellphone number is required!",
              minLength: {
                value: 10,
                message: "Cellphone number must be atleast 10 digits long!",
              },
              maxLength: {
                value: 12,
                message: "Cellphone number must be 12 digits long!",
              },
            })}
          />
          {errors.cellphone_number && (
            <p className="text-md md:text-sm font-medium text-center text-red-300">
              {errors.cellphone_number.message}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-2 justify-center w-full">
        <label htmlFor="purpose" className="text-lg md:text-md font-light">
          Purpose
        </label>
        <textarea
          cols={40}
          rows={4}
          id="purpose"
          className="w-full border border-blue-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-xl"
          {...register("purpose", {
            required: "Please write your purpose for visit!",
            minLength: { value: 3, message: "Your sentence is too short!" },
          })}
        ></textarea>
        {errors.purpose && (
          <p className="text-md md:text-sm font-medium text-center text-red-300">
            {errors.purpose.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-2 justify-center w-full">
        <label htmlFor="lab" className="text-lg md:text-md font-light">
          Lab
        </label>
        <select
          id="lab"
          className="w-full border border-blue-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-xl"
          {...register("lab_name", {
            required: "Please select the lab!",
          })}
        >
          <option value=""></option>
          <option value="Amajuba Teacher Centre">
            Amajuba Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Bangizwe Teacher Centre">
            Bangizwe Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="BushBuckridge Teacher Centre">
            BushBuckridge Teacher Centre (Mpumalanga)
          </option>
          <option value="Chartswoth Teacher Centre">
            Chartswoth Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Jolivet Teacher Centre">
            Jolivet Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Jozini Teacher Centre">
            Jozini Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Kediemetse Teacher Centre">
            Kediemetse Teacher Centre (North West)
          </option>
          <option value="Khanyanjalo Teacher Centre">
            Khanyanjalo Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Lentheng Teacher Centre">
            Lentheng Teacher Centre (Gauteng)
          </option>
          <option value="Lusikisiki Teacher Centre">
            Lusikisiki Teacher Centre (Eastern Cape)
          </option>
          <option value="Maphumulo Teacher Centre">
            Maphumulo Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Masakhuxolo Teacher Centre">
            Masakhuxolo Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Mbhudula Teacher Centre">
            Mbhudula Teacher Centre (Mpumalanga)
          </option>
          <option value="Mdantsane Teacher Centre">
            Mdantsane Teacher Centre (Eastern Cape)
          </option>
          <option value="Mkhuhlu Teacher Centre">
            Mkhuhlu Teacher Centre (Mpumalanga)
          </option>
          <option value="Mmakau Teacher Centre">
            Mmakau Teacher Centre (Gauteng)
          </option>
          <option value="Mokatsane Teacher Centre">
            Mokatsane Teacher Centre (North West)
          </option>
          <option value="Ndwendwe Teacher Centre">
            Ndwendwe Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Pheonix Teacher Centre">
            Pheonix Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Phungashe Teacher Center">
            Phungashe Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Rustenburg Teacher Centre">
            Rustenburg Teacher Centre (North West)
          </option>
          <option value="Seshego Teacher Centre">
            Seshego Teacher Centre (Limpopo)
          </option>
          <option value="Shongwe Teacher Centre">
            Shongwe Teacher Centre (Mpumalanga)
          </option>
          <option value="Soshanguve Teacher Centre">
            Soshanguve Teacher Centre (Gauteng)
          </option>
          <option value="Sterkspruit Teacher Centre">
            Sterkspruit Teacher Centre (Eastern cape)
          </option>
          <option value="Tivumbeni Teacher Centre">
            Tivumbeni Teacher centre (Limpopo)
          </option>
          <option value="Tugela Ferry Teacher Centre">
            Tugela Ferry Teacher Centre (Kwa-Zulu Natal)
          </option>
          <option value="Umzinyathi Teacher Centre">
            Umzinyathi Teacher centre (Kwa-Zulu Natal)
          </option>
          <option value="Vuselela Teacher Centre">
            Vuselela Teacher Centre (North West)
          </option>
        </select>
        {errors.lab_name && (
          <p className="text-md md:text-sm font-medium text-center text-red-300">
            {errors.lab_name.message}
          </p>
        )}
      </div>
      <div className="flex justify-center items-center my-5">
        <button
          type="submit"
          className="w-auto disabled:bg-blue-200 bg-green-400 px-3 py-2 text-white text-center font-bold rounded-full cursor-pointer hover:bg-green-600"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Logging Visit..." : "Submit"}
        </button>
      </div>
      {results !== null && (
        <div className="w-full flex justify-center">
          <p className="text-lg md:text-md font-bold">{results.message}</p>
        </div>
      )}
    </form>
  );
}
export default VisitorLogForm;
