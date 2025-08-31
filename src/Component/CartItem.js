
const CartItem = ({ item, onIncrease, onDecrease }) => {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-img" />
      <div className="cart-info">
        <h4>{item.name}</h4>
        <p>Price: ${item.price}</p>
      </div>
      <div className="cart-actions">
        <button className="btn-decrease" onClick={() => onDecrease(item.id)}>-</button>
        <span>{item.quantity}</span>
        <button className="btn-increase" onClick={() => onIncrease(item.id)}>+</button>
      </div>
    </div>
  );
};

export default CartItem;
