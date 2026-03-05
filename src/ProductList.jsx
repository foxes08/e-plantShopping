import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";

const plantCategories = [
  {
    id: "aromatic",
    name: "Aromatic Plants",
    description: "Fill your home with natural fragrance",
    plants: [
      {
        name: "Lavender",
        cost: 12,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Bloeiende_lavendel.jpg/1280px-Bloeiende_lavendel.jpg",
        description: "Calming purple blooms with a soothing scent. Ideal for bedrooms.",
      },
      {
        name: "Mint",
        cost: 8,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Minze.jpg/1280px-Minze.jpg",
        description: "Fresh and invigorating. Grows quickly and doubles as a culinary herb.",
      },
      {
        name: "Jasmine",
        cost: 15,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Jasminum_polyanthum.jpg/1280px-Jasminum_polyanthum.jpg",
        description: "Delicate white flowers with an intoxicating evening fragrance.",
      },
      {
        name: "Rosemary",
        cost: 10,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Rosemary_bush.jpg/1280px-Rosemary_bush.jpg",
        description: "Woody herb with a pine-like aroma. Heat-tolerant and drought resistant.",
      },
    ],
  },
  {
    id: "medicinal",
    name: "Medicinal Plants",
    description: "Nature's pharmacy for your home",
    plants: [
      {
        name: "Aloe Vera",
        cost: 14,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/1280px-Aloe_vera_flower_inset.png",
        description: "Soothing gel for skin. Nearly indestructible and great for beginners.",
      },
      {
        name: "Chamomile",
        cost: 9,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Matricaria_July_2011.jpg/1280px-Matricaria_July_2011.jpg",
        description: "Tiny daisy-like flowers. Harvested petals brew a relaxing herbal tea.",
      },
      {
        name: "Lemon Balm",
        cost: 11,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Lemon_balm_in_garden.jpg/1280px-Lemon_balm_in_garden.jpg",
        description: "Citrus-scented leaves with calming properties. Repels insects naturally.",
      },
      {
        name: "Basil",
        cost: 7,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Basil-Basilico-Ocimum_basilicum-albahaca.jpg/1280px-Basil-Basilico-Ocimum_basilicum-albahaca.jpg",
        description: "Rich in antioxidants. A kitchen staple with anti-inflammatory benefits.",
      },
    ],
  },
  {
    id: "air-purifying",
    name: "Air Purifying Plants",
    description: "Cleaner air, healthier living",
    plants: [
      {
        name: "Spider Plant",
        cost: 13,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Spider_Plant.jpg/1280px-Spider_Plant.jpg",
        description: "Removes toxins from indoor air. Fast-growing and hard to kill.",
      },
      {
        name: "Peace Lily",
        cost: 18,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/1280px-Spathiphyllum_cochlearispathum_RTBG.jpg",
        description: "Elegant white blooms. Thrives in low light and filters indoor air.",
      },
      {
        name: "Snake Plant",
        cost: 16,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/800px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg",
        description: "Produces oxygen at night. Perfect for bedrooms and low-light corners.",
      },
      {
        name: "Boston Fern",
        cost: 20,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Boston_fern_EFS.jpg/1280px-Boston_fern_EFS.jpg",
        description: "Lush hanging fronds that humidify the air naturally.",
      },
    ],
  },
  {
    id: "succulents",
    name: "Succulents & Cacti",
    description: "Low maintenance, high character",
    plants: [
      {
        name: "Echeveria",
        cost: 10,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Echeveria_raindrops.jpg/1280px-Echeveria_raindrops.jpg",
        description: "Rosette-shaped succulent with pastel hues. Perfect for desktops.",
      },
      {
        name: "Jade Plant",
        cost: 14,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Jade_plant_%28Crassula_ovata%29_1.jpg/1280px-Jade_plant_%28Crassula_ovata%29_1.jpg",
        description: "A symbol of good luck. Lives for decades with minimal water.",
      },
      {
        name: "Haworthia",
        cost: 11,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Haworthia_attenuata1.jpg/1280px-Haworthia_attenuata1.jpg",
        description: "Compact and striking. Survives in indirect light and low water.",
      },
      {
        name: "Golden Barrel Cactus",
        cost: 17,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Echinocactus_grusonii_Hildm.jpg/800px-Echinocactus_grusonii_Hildm.jpg",
        description: "Bold spherical cactus. A statement piece for sunny windowsills.",
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const getCartItem = (name) => cartItems.find((i) => i.name === name);

  return (
    <div className="product-list-page">
      <div className="page-header">
        <h1>Our Plants</h1>
        <p>Handpicked for every corner of your home</p>
      </div>

      {plantCategories.map((category) => (
        <section key={category.id} className="category-section">
          <div className="category-header">
            <h2>{category.name}</h2>
            <p>{category.description}</p>
          </div>
          <div className="plant-grid">
            {category.plants.map((plant) => {
              const inCart = getCartItem(plant.name);
              return (
                <div key={plant.name} className="plant-card">
                  <div className="plant-image-wrap">
                    <img src={plant.image} alt={plant.name} className="plant-img" />
                  </div>
                  <div className="plant-info">
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-desc">{plant.description}</p>
                    <div className="plant-footer">
                      <span className="plant-cost">${plant.cost}</span>
                      <button className={`btn ${inCart ? "btn-added" : "btn-primary"}`} onClick={() => dispatch(addItem(plant))} disabled={!!inCart}>
                        {inCart ? `✓ In Cart (${inCart.quantity})` : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
