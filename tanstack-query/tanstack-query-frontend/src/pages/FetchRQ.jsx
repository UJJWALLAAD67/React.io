import React from "react";
import { useQuery } from "@tanstack/react-query";
export default function FetchRQ() {
  const getProductsData = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      return data;
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  const { data } = useQuery({
    queryKey: ["products"],
    queryFn: getProductsData,
  });

  return (
    <div className="container mx-auto p-8">
      <div className="grid grid-cols-3 gap-8  ">
        {data?.map((product) => (
          <li
            key={product.id}
            className="list-none flex flex-col "
          >
            <img src={product.image} alt="" className="" />
            <p>Price:{product.price}</p>
          </li>
        ))}
      </div>
    </div>
  );
}
