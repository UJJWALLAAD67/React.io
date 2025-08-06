import { useEffect, useState } from "react";

const UseEffect = () => {
    const [users, setUsers] = useState([]);
    const [showUsers, setShowUsers] = useState(false);
    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );
            const jsonResponse = await response.json();

            setUsers(jsonResponse);
        };
        fetchData();
    }, []);
    const handleClick = () => {
        setShowUsers(prev => !prev)

    }
    return (
        <div className="container mx-auto flex flex-col items-center justify-between gap-8 ">
            <button className='p-2 border cursor-pointer rounded text-white bg-blue-500 ' onClick={handleClick}>{showUsers ? 'Hide Users' : 'Show Users'}</button>
            <div className={`transition-all duration-500 ease-in-out mask-origin-fill w-full overflow-hidden ${showUsers ? "opacity-100 max-h-[1000px]" : "opacity-0  max-h-0"} `} >
                <DisplayUsers users={users} />

            </div>

        </div>
    );
};

export default UseEffect;

function DisplayUsers({ users }) {
    return (
        <ul className="grid grid-cols-2 gap-4 transition-all ease ">
            {users.map((user) => (
                <li key={user.id} className="border" >
                    <ul className="flex flex-col p-5 justify-between gap-1 wrap-anywhere">
                        {Object.entries(user).map(([key, value]) => (
                            <li key={key}>
                                <strong>{key}</strong>:
                                {typeof value === "object" ? JSON.stringify(value) : value}
                            </li>
                        ))}
                    </ul>
                </li>
            ))}
        </ul>
    )
}