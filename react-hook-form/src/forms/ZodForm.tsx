import React from "react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  username: z.string().nonempty("Required"),
  email: z.email("Invalid Email").nonempty("Required"),
  age: z.number(),
});
type FormValues = {
  username: string;
  email: string;
  age: number;
};
const ZodForm = () => {
  const form = useForm<FormValues>({
    defaultValues: {
      username: "",
      email: "",
      age: undefined,
    },
    resolver: zodResolver(schema),
  });
  const { register, handleSubmit, formState } = form;
  const { errors } = formState;
  const onSubmit = (Data) => {
    console.log(Data);
  };
  return (
    <div>
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="username">UserName:</label>
          <input type="text" id="username" {...register("username")} />
          <p>{errors.username?.message}</p>
        </div>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="text" id="email" {...register("email")} />
          <p>{errors.email?.message}</p>
        </div>
        <div>
          <label htmlFor="age">Age:</label>
          <input
            type="text"
            id="age"
            {...register("age", { valueAsNumber: true })}
          />
          <p>{errors.age?.message}</p>
        </div>
        <button>Submit</button>
      </form>
    </div>
  );
};

export default ZodForm;
