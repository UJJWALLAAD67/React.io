import { useContext } from "react";
import { userContext } from "./Context";

export default function Card() {
  const users = useContext(userContext);

  return (
    <div className="container mx-auto ">
      <ul className="flex flex-col">
        {users.map((user) => (
          <ul>
            {Object.entries(user).map(([key, value]) => (
              <li key={key}>
                <strong>{key}</strong> :
                {typeof value === "object" ? JSON.stringify(value) : value}
              </li>
            ))}
          </ul>
        ))}
      </ul>
    </div>
  );
}
