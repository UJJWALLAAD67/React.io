import { useContext, useEffect, useReducer } from "react";
import todoContext from "./Context";
import List from "../components/List";
import TodoForm from "../components/TodoForm";


const STORAGE_KEY = "todo";
const storedTodo = JSON.parse(localStorage.getItem(STORAGE_KEY));

const initialValue = storedTodo && storedTodo.length > 0 ? storedTodo : ["Wake-Up", "Exercise", "Ready for office"];


function todoUpdater(state, action) {
    switch (action.type) {
        case "ADD": {
            let newstate = [...state, action.payload];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newstate));
            return newstate;

        }
        case "REMOVE": {
            let newstate = state.filter((_, id) => id !== action.payload);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newstate));
            return newstate;

        }
        case "REMOVE-ALL": {
            let newstate = []
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newstate));
            return newstate;

        }

        default:
            return state;
    }
}

export default function Reducer() {


    const [todos, dispatch] = useReducer(todoUpdater, initialValue);

    const addTodo = (todo) => {
        dispatch({
            type: "ADD",
            payload: todo,
        });
    };
    const remove = (id) => {
        dispatch({
            type: "REMOVE",
            payload: id,
        });
    };

    const removeAll = () => {
        dispatch({
            type: "REMOVE-ALL",

        })
    }

    return (
        <todoContext.Provider value={{ todos, addTodo, remove, removeAll }}>
            <TodoForm />
            <List />
        </todoContext.Provider>
    );
}
