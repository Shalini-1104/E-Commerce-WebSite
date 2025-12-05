import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = () => {
  const [apiData, setApiData] = useState([]);
  const fetchData = async () => {
    const { data } = await axios("https://fakestoreapi.com/products");
    console.log(data);
    setApiData(data);
  };

  // useEffect(()=>(
  //     fetchData()
  // ),[])

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <div className="grid grid-cols-4 gap-5 p-5">
        {apiData.map((item, index) => (
          <Link key={index} to={`/details/${item.id}`}>
            <div className="border-2 p-3">
              <img
                src={item.image}
                alt={item.image}
                className="aspect-square object-contain"
              />
              <p className="line-clamp-1">{item.title}</p>
              <p className="font-bold">{item.price} Rs</p>
              <div className="flex gap-1.5 items-center">
                <p className="w-fit bg-red-400 p-1 px-1.5 rounded mt-1">
                  🌟{item.rating.rate}
                </p>
                <p className="font-semibold">{item.rating.count}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Products;
