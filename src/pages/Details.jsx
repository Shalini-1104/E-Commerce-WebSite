import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Details = () => {
  const [singleData, setSingleData] = useState(null);
  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios(`https://fakestoreapi.com/products/${id}`);
      console.log(data);
      setSingleData(data);
    };
    fetchData()
  }, []);
  return (
    <div className="grid  grid-cols-2 p-5 px-10 gap-10  ">
      <div >
        <img src={singleData?.image} alt="" className="aspect-square object-contain"/>
      </div>
      <div className="  w-fit h-[250px] text-justify space-y-4">

      <h3 className="font-extrabold text-4xl">{singleData?.title}</h3>
      <h4 className="font-semibold">{singleData?.description}</h4>
      </div>
    </div>
  )
};

export default Details;
