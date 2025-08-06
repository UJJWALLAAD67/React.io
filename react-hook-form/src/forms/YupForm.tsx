import React from "react";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  username: yup.string().required("Required"),
  email: yup.string().email("Invalid Format").required("Required"),
  age: yup.number().positive().required("Required"),
});

type FormValues = {
  username: string;
  email: string;
  age: number;
};
const YupForm = () => {
  const form = useForm<FormValues, any, FormValues>({
    defaultValues: {
      username: "",
      email: "",
      age: 0,
    },
    resolver: yupResolver(schema),
  });
  const { register, formState, control, handleSubmit } = form;
  const { errors } = formState;
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <div>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="username">UserName: </label>
          <input type="text" id="username" {...register("username")} />
          <p>{errors.username?.message}</p>
        </div>
        <div>
          <label htmlFor="email">Email: </label>
          <input type="text" id="email" {...register("email")} />
          <p>{errors.email?.message}</p>
        </div>
        <div>
          <label htmlFor="age">Age: </label>
          <input type="text" id="age" {...register("age")} />
          <p>{errors.age?.message}</p>
        </div>
        <button>Submit</button>
      </form>
      <DevTool control={control} />
    </div>
  );
};

export default YupForm;
