import { useParams } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";

const MealDetailsPage = () => {
  // 🟢 URL থেকে meal এর id নেওয়া হচ্ছে (যেমন: /meals/52772)
  const params = useParams();

  // 🟢 নির্দিষ্ট meal এর ডেটা এখানে রাখা হবে
  const [categories, setCategories] = useState([]);

  // 🟢 কম্পোনেন্ট লোড হওয়ার পর একবার ডেটা ফেচ হবে
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      // ⚡ এখানে meal id অনুযায়ী API এ রিকোয়েস্ট যাচ্ছে
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${params.id}`
      );

      // ⚡ meal এর বিস্তারিত স্টেটে রাখা হচ্ছে
      setCategories(res.data.meals);
    } catch (error) {
      console.error("ডেটা আনতে সমস্যা হয়েছে:", error);
    }
  };

  return (
    <div>
      <h2>Meal Details</h2>

      {/* 🟢 map ব্যবহার করে meal ডেটার UI তৈরি করা হচ্ছে */}
      {categories.map((item) => (
        <div key={item.idMeal}>
          <h3>{item.strMeal}</h3>
          <img src={item.strMealThumb} alt={item.strMeal} />
          <p>Category: {item.strCategory}</p>
          <p>Area: {item.strArea}</p>
        </div>
      ))}
    </div>
  );
};

export default MealDetailsPage;
