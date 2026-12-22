import { createContext, useContext, useState, useEffect } from "react";
import instance from "../axios";
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  async function fetchCart() {
    try {
      const response = await instance.get("/cart");
      setCartItems(response.data.cart);
      console.log(response.data.cart);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchCart();
  }, []);

  async function addToCart(productId) {
    await instance.post("/cart/add", {
      productId: productId,
    });
    await fetchCart();
  }
  async function updateQuantity(cartItem, newQuantity) {
    try {
      await instance.patch(`/cart/${cartItem._id}`, {
        quantity: newQuantity,
      });

      setCartItems(
        cartItems.map((item) =>
          item._id === cartItem._id ? { ...item, quantity: newQuantity } : item
        )
      );
    } catch (error) {
      console.log(error);
    }
  }
  async function removeItem(cartItemId) {
    try {
      await instance.delete(`/cart/${cartItemId}`);

      setCartItems(cartItems.filter((item) => item._id !== cartItemId));
    } catch (error) {
      console.log(error);
    }
  }
  async function clearCart() {
    try {
      await instance.delete("/cart/clear");

      setCartItems([]);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <CartContext.Provider
      value={{
        addToCart,
        setCartItems,
        cartItems,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
