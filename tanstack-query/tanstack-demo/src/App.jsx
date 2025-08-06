import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import Loading from "./Loading";
export default function App() {
  const [id, setId] = useState(1);
  const [on, setOn] = useState(true);
  const getTodos = async () => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/comments?postId=${id}`
    );
    return await response.json();
  };

  const query = useQuery({
    queryKey: ["todos", id],
    queryFn: getTodos,
    enabled:on,
  });

  const { data, isPending, refetch, error } = query;

  if (error) {
    alert("Something went wrong");
  }

  return (
    <div>
      {" "}
      <div>{isPending ? <Loading /> : JSON.stringify(data.slice(0, 10))}</div>
      <button onClick={() => refetch()}>Refetch</button>
      <button onClick={() => setId((prev) => prev + 1)}>Increment Id</button>
      <button onClick={() => setOn((prev) => !prev)}>
        {on ? `Clear` : `Fetch`}
      </button>
    </div>
  );
}
