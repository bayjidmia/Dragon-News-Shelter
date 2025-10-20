import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsCard from "../Component/NewsCard/NewsCard";

const Categorynews = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [categorynews, setcategorynews] = useState([]);
  useEffect(() => {
    if (id == "0") {
      return setcategorynews(data);
    } else if (id == "1") {
      const filternewsed = data.filter(
        (news) => news.others.is_today_pick == true
      );

      return setcategorynews(filternewsed);
    } else {
      const filternewsed = data.filter((news) => news.category_id == id);
      console.log(filternewsed);

      setcategorynews(filternewsed);
    }
  }, [data, id]);

  return (
    <div>
      {" "}
      <div className="mb-5">
        {" "}
        <h1 className="font-bold text-accent">
          {" "}
          Total <span className="text-secondary">
            ({categorynews.length})
          </span>{" "}
          News found
        </h1>
      </div>
      <div className="grid grid-cols-1">
        {categorynews.map((category) => (
          <NewsCard key={category.id} category={category}></NewsCard>
        ))}
      </div>
    </div>
  );
};

export default Categorynews;
