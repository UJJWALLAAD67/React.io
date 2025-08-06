import { createContext, useEffect, useState } from "react";
import Card from "./Card";

export const userContext = createContext();

export default function Context() {
    const [user, setUser] = useState([]);
    useEffect(() => {
        fetch("https://dummyjson.com/posts")
            .then((res) => res.json())
            .then((data) => setUser(data.posts))
            .catch((err) => console.error(err));
    }, []);


    return (
        <div>
            <userContext.Provider value={user}>
                <Card />
            </userContext.Provider>
        </div>
    );
}
