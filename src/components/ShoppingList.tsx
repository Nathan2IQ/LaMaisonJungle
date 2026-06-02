import { useState } from "react";
import { plantList } from "../datas/plantList";
import PlantItem from "./ui/PlantItem";
import Categories from "./Categories";
import "../styles/ShoppingList.css";
import type { CartItem, Plant } from "../types/index";

function ShoppingList({ addToCart }: { addToCart: (item: CartItem) => void }) {
  const [activeCategory, setActiveCategory] = useState("");
  const categories = plantList.reduce(
    (acc, plant) =>
      acc.includes(plant.category) ? acc : acc.concat(plant.category),
    [] as string[],
  );

  const handleAddToCart = (plant: Plant) => {
    addToCart({ ...plant, amount: 1 });
  };

  return (
    <div className="lmj-shopping-list">
      <Categories
        categories={categories}
        setActiveCategory={setActiveCategory}
        activeCategory={activeCategory}
      />

      <ul className="lmj-plant-list">
        {plantList.map((plant) =>
          !activeCategory || activeCategory === plant.category ? (
            <li key={plant.id}>
              <PlantItem
                id={plant.id}
                cover={plant.cover}
                name={plant.name}
                water={plant.water}
                light={plant.light}
                price={plant.price}
                category={plant.category}
                description={plant.description}
                onAddToCart={() => handleAddToCart(plant)}
              />
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}

export default ShoppingList;
