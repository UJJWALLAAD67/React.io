import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

import { differenceInYears } from "date-fns";

type FormValues = {
  username: string;
  email: string;
  channel: string;
  phoneNumber: { number: string }[];
  social: {
    twitter: string;
    facebook: string;
  };
  skills: { name: string }[];
  dateOfBirth: Date;
  age: string;
};

const ReactHookForm = () => {
  const form = useForm<FormValues>({
    defaultValues: {
      username: "ujjwal",
      email: "anshul@gmail.com",
      channel: "Youtube",
      social: {
        facebook: "",
        twitter: "",
      },
      phoneNumber: [{ number: "" }],
      skills: [{ name: "" }],

      age: "",
    },
    mode: "onBlur", //"onChange","onSubmit","all"
  });
  const {
    register,
    control,
    handleSubmit,
    formState,
    getValues,
    setValue,
    watch,
    reset,
    trigger,
  } = form;
  const {
    errors,
    isValid,
    isDirty,
    isSubmitting,
    isSubmitted,
    isSubmitSuccessful,
  } = formState;
  const {
    fields: phoneFields,
    append: appendPhone,
    remove: removePhone,
  } = useFieldArray({
    name: "phoneNumber",
    control,
  });
  const {
    fields: skillsFields,
    append: appendSkills,
    remove: removeSkills,
  } = useFieldArray({
    name: "skills",
    control,
  });

  const onSubmit = (data) => {
    console.log("form Data Submitted", data);
  };

  const handleGetValues = () => {
    console.log(getValues());
  };
  const dateOfBirth = watch("dateOfBirth");
  useEffect(() => {
    if (dateOfBirth) {
      const dob = new Date(dateOfBirth);
      if (!isNaN(dob.getTime())) {
        const today = new Date();
        const age = differenceInYears(today, dob);

        age > 0 && setValue("age", age.toString());
      }
    }
  }, [dateOfBirth, setValue]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  const onError = (errors: any) => {
    console.log(errors);
  };
  return (
    <div className=" flex items-center  justify-center">
      <form
        className="flex flex-col bg-slate-800 justify-between border gap-8 p-8 "
        onSubmit={handleSubmit(onSubmit, onError)}
        noValidate
      >
        <div className="flex items-center  justify-between gap-2 rounded pl-1 bg-amber-200">
          <label htmlFor="username">Username: </label>
          <input
            type="text"
            id="username"
            {...register("username", {
              required: {
                value: true,
                message: "Username is Required",
              },
            })}
            className="border rounded outline-none p-2"
          />
        </div>
        <p className="text-red-500 mt-[-1.5rem]">{errors.username?.message}</p>
        <div className="flex items-center justify-between gap-2 pl-1  bg-amber-200 rounded">
          <label htmlFor="email">E-mail:</label>
          <input
            type="email"
            id="email"
            {...register("email", {
              pattern: {
                value: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                message: "invalid eamil format",
              },
              required: {
                value: true,
                message: "Email is Required",
              },
              validate: {
                notAdmin: (fieldData) => {
                  return (
                    fieldData !== "admin@example.com" ||
                    "try with another email"
                  );
                },
                notBlackListed: (fieldData) => {
                  return (
                    !fieldData.endsWith("baddomain.com") ||
                    "this domain is not supported"
                  );
                },
                emailAvailable: async (fieldData) => {
                  const response = await fetch(
                    `https://jsonplaceholder.typicode.com/users?email=${fieldData}`
                  );
                  const data = await response.json();
                  return data.length == 0 || "Email is Already Registered";
                },
              },
            })}
            className="border  rounded outline-none p-2"
          />{" "}
        </div>
        <p className="text-red-500 mt-[-1.5rem]">{errors.email?.message}</p>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200">
          <label htmlFor="channel">Channel:</label>
          <input
            type="text"
            id="channel"
            {...register("channel", {
              required: {
                value: true,
                message: "Channel name is Required",
              },
            })}
            className="border  rounded outline-none p-2"
          />{" "}
        </div>
        <p className="text-red-500 mt-[-1.5rem]">{errors.channel?.message}</p>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200">
          <label htmlFor="twitter">Twitter:</label>
          <input
            type="text"
            id="twitter"
            {...register("social.twitter", {
              required: {
                value: true,
                message: "account name is Required",
              },
            })}
            className="border  rounded outline-none p-2"
          />{" "}
        </div>
        <p className="text-red-500 mt-[-1.5rem]">
          {errors.social?.twitter?.message}
        </p>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200">
          <label htmlFor="facebook">Facebook:</label>
          <input
            type="text"
            id="facebook"
            {...register("social.facebook", {
              required: {
                value: true,
                message: "Account name is Required",
              },
            })}
            className="border  rounded outline-none p-2"
          />{" "}
        </div>{" "}
        <p className="text-red-500 mt-[-1.5rem]">
          {errors.social?.facebook?.message}
        </p>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200">
          <label htmlFor="primary-phone"> Primary Phone Number:</label>
          {phoneFields.map((field, index) => {
            return (
              <div key={field.id}>
                {" "}
                <input
                  type="text"
                  id={`phone-${index}`}
                  {...register(`phoneNumber.${index}.number`)}
                  className="border  rounded outline-none p-2"
                />
                {index > 0 && (
                  <button type="button" onClick={() => removePhone(index)}>
                    remove number
                  </button>
                )}
              </div>
            );
          })}
        </div>{" "}
        <button type="button" onClick={() => appendPhone({ number: "" })}>
          Add secondary number
        </button>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200 ">
          <label htmlFor="skills">Skills:</label>
          <div>
            {skillsFields.map((field, index) => (
              <div key={field.id} className="">
                <input
                  type="text"
                  id="skills"
                  {...register(`skills.${index}.name`)}
                  className="border  rounded outline-none p-2"
                />
                {index > 0 && (
                  <button type="button" onClick={() => removeSkills(index)}>
                    Remove Skills
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => appendSkills({ name: "" })}>
          Add Skills
        </button>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200 ">
          <label htmlFor="dateOfBirth">Date of birth:</label>

          <input
            type="Date"
            id="dateOfBirth"
            {...register(`dateOfBirth`, { valueAsDate: true })}
            className="border  rounded outline-none p-2"
          />
        </div>
        <div className="flex justify-between  items-center gap-2  rounded pl-1 bg-amber-200 ">
          <label htmlFor="age">Age:</label>

          <input
            type="text"
            id="age"
            {...register(`age`)}
            className="border  rounded outline-none p-2"
            readOnly
          />
        </div>
        <div className="flex  justify-evenly">
          <button
            type="submit"
            disabled={isSubmitting}
            className="p-2 bg-blue-500 rounded text-lg"
          >
            Submit
          </button>
          <button
            type="button"
            className="p-2 bg-blue-500 rounded text-lg"
            onClick={handleGetValues}
          >
            Get Values{" "}
          </button>
          <button
            type="button"
            className="p-2 bg-blue-500 rounded text-lg"
            onClick={() => trigger()}
          >
            Validate
          </button>
        </div>
      </form>
      <DevTool control={control} />
    </div>
  );
};

export default ReactHookForm;
