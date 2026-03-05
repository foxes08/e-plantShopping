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
        image: "https://images.unsplash.com/photo-1471086569966-db3eebc25a59?w=400&auto=format&fit=crop&q=80",
        description: "Calming purple blooms with a soothing scent. Ideal for bedrooms.",
      },
      {
        name: "Mint",
        cost: 8,
        image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&auto=format&fit=crop&q=80",
        description: "Fresh and invigorating. Grows quickly and doubles as a culinary herb.",
      },
      {
        name: "Jasmine",
        cost: 15,
        image: "https://images.unsplash.com/photo-1596073419667-9d77d59f033f?w=400&auto=format&fit=crop&q=80",
        description: "Delicate white flowers with an intoxicating evening fragrance.",
      },
      {
        name: "Rosemary",
        cost: 10,
        image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=400&auto=format&fit=crop&q=80",
        description: "Woody herb with a pine-like aroma. Heat-tolerant and drought resistant.",
      },
      {
        name: "Lemongrass",
        cost: 9,
        image: "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400&auto=format&fit=crop&q=80",
        description: "Bright citrusy scent. Popular in Southeast Asian cooking and aromatherapy.",
      },
      {
        name: "Eucalyptus",
        cost: 13,
        image: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=400&auto=format&fit=crop&q=80",
        description: "Refreshing menthol fragrance. Dried stems make stunning home decor.",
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
        image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&auto=format&fit=crop&q=80",
        description: "Soothing gel for skin. Nearly indestructible and great for beginners.",
      },
      {
        name: "Chamomile",
        cost: 9,
        image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400&auto=format&fit=crop&q=80",
        description: "Tiny daisy-like flowers. Harvested petals brew a relaxing herbal tea.",
      },
      {
        name: "Lemon Balm",
        cost: 11,
        image: "https://images.unsplash.com/photo-1622467827417-bbe2237067a9?w=400&auto=format&fit=crop&q=80",
        description: "Citrus-scented leaves with calming properties. Repels insects naturally.",
      },
      {
        name: "Basil",
        cost: 7,
        image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400&auto=format&fit=crop&q=80",
        description: "Rich in antioxidants. A kitchen staple with anti-inflammatory benefits.",
      },
      {
        name: "Turmeric",
        cost: 12,
        image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400&auto=format&fit=crop&q=80",
        description: "Vivid golden rhizomes with powerful anti-inflammatory properties.",
      },
      {
        name: "Holy Basil",
        cost: 8,
        image: "https://images.unsplash.com/photo-1590673584893-f3c2c74d5a01?w=400&auto=format&fit=crop&q=80",
        description: "Sacred herb in Ayurveda. Relieves stress and boosts immunity naturally.",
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
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&auto=format&fit=crop&q=80",
        description: "Removes toxins from indoor air. Fast-growing and hard to kill.",
      },
      {
        name: "Peace Lily",
        cost: 18,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=400&auto=format&fit=crop&q=80",
        description: "Elegant white blooms. Thrives in low light and filters indoor air.",
      },
      {
        name: "Snake Plant",
        cost: 16,
        image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&auto=format&fit=crop&q=80",
        description: "Produces oxygen at night. Perfect for bedrooms and low-light corners.",
      },
      {
        name: "Boston Fern",
        cost: 20,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop&q=80",
        description: "Lush hanging fronds that humidify the air naturally.",
      },
      {
        name: "Pothos",
        cost: 11,
        image: "https://images.unsplash.com/photo-1622398925373-3f91b1e275f5?w=400&auto=format&fit=crop&q=80",
        description: "Trailing vines that clean the air. Thrives in nearly any light condition.",
      },
      {
        name: "Bamboo Palm",
        cost: 22,
        image: "https://images.unsplash.com/photo-1604762524889-b9ef6a63e87a?w=400&auto=format&fit=crop&q=80",
        description: "Tall and elegant. One of the best natural air humidifiers available.",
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
        image: "https://images.unsplash.com/photo-1459416046011-2c5ac5c87a4f?w=400&auto=format&fit=crop&q=80",
        description: "Rosette-shaped succulent with pastel hues. Perfect for desktops.",
      },
      {
        name: "Jade Plant",
        cost: 14,
        image: "https://images.unsplash.com/photo-1541560052-77ec1bbc09f7?w=400&auto=format&fit=crop&q=80",
        description: "A symbol of good luck. Lives for decades with minimal water.",
      },
      {
        name: "Haworthia",
        cost: 11,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&auto=format&fit=crop&q=80",
        description: "Compact and striking. Survives in indirect light and low water.",
      },
      {
        name: "Golden Barrel Cactus",
        cost: 17,
        image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&auto=format&fit=crop&q=80",
        description: "Bold spherical cactus. A statement piece for sunny windowsills.",
      },
      {
        name: "Burro's Tail",
        cost: 12,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&auto=format&fit=crop&q=80",
        description: "Cascading blue-green beads. Stunning in hanging baskets.",
      },
      {
        name: "Zebra Plant",
        cost: 13,
        image: "https://images.unsplash.com/photo-1520410214655-5e73be6fd44c?w=400&auto=format&fit=crop&q=80",
        description: "Striking white-striped leaves. Compact and thrives in indirect light.",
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
