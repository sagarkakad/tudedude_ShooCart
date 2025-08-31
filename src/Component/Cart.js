import CartItem from "./CartItem";

const Cart = ({ cartItems, onIncrease, onDecrease }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cartItems.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
          />
        ))
      )}
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;
