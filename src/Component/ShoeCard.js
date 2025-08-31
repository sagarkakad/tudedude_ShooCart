
const ShoeCard = ({ shoe, onAddToCart }) => {
  return (
    <div className="shoe-card">

       
      <img src={shoe.image} alt={shoe.name} className="shoe-img" />
      <h3>{shoe.name}</h3>
      <p>${shoe.price}</p>
      <button onClick={() => onAddToCart(shoe)}>Add to Cart</button>
    </div>
  );
};

export default ShoeCard;
