import React, { useContext } from "react";
import todoContext from "../store/Context";
export default function List() {
    const { todos, remove, removeAll } = useContext(todoContext);



    return (
        <div className="container mx-auto  mt-10 ">
            <ul className="flex flex-col  gap-3 ">
                {todos.map((task, index) => (
                    <li key={index} className="flex items-center justify-between border border-slate-500 rounded pl-2">
                        <p>{task} </p>
                        <button key={index} className="bg-red-500 p-2 rounded " onClick={() => remove(index)}>Remove</button>
                    </li>
                ))}
                {todos.length > 0 && <button className="bg-red-500 p-2 rounded " onClick={removeAll}>Remove All Task </button>}
            </ul>
            

        </div>
    );
}
