import React, { useState } from "react";
import ShoeList from "./Component/ShoeList";
import Cart from "./Component/Cart";
import "./App.css";
import nic1 from "./assets/nic1.jpeg";
import nic2 from "./assets/nic2.jpeg";
import nic3 from "./assets/nic3.jpeg";
import nic4 from "./assets/nic4.jpeg";
import nic5 from "./assets/nic5.jpeg";
const App = () => {
  const [cart, setCart] = useState([]);

  const shoes = [
    { id: 1, name: "Nike Classic Sneaker", price: 75, image:nic1 },
    { id: 2, name: "Nike Running Shoes", price: 80, image: nic2 },
    { id: 3, name: "Nike Dunk Shoes", price: 80, image: nic3 },
    { id: 4, name: "Nike chuncky Shoes", price: 80, image: nic4 },
    { id: 5, name: "Nike Air Shoes", price: 80, image: nic5 },

  ];

  const addToCart = (shoe) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === shoe.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === shoe.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...shoe, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <div className="app">
      <ShoeList shoes={shoes} onAddToCart={addToCart} />
      <Cart
        cartItems={cart}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
      />
    </div>
  );
};

export default App;
