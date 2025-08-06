import React from "react";
import ReactHookForm from "./forms/ReactHookForm";
import YupForm from "./forms/YupForm";
import ZodForm from "./forms/ZodForm";
import MuiLoginForm from "./forms/MuiLoginForm";
const App = () => {
  return (
    <div className="container mx-auto min-h-screen my-auto">
      <ReactHookForm />
      {/* <YupForm />
            <ZodForm/>
            <MuiLoginForm /> */}
    </div>
  );
};

export default App;
