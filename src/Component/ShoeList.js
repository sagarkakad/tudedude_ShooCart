import ShoeCard from "./ShoeCard";

const ShoeList = ({ shoes, onAddToCart }) => {
  return (
    <div className="shoe-list">
      <h2>Available Shoes</h2>
      <div className="shoe-grid">
        {shoes.map((shoe) => (
          <ShoeCard key={shoe.id} shoe={shoe} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
};

export default ShoeList;
