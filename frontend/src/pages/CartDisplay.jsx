import { useCart } from "../contexts/CartProvider";
function cartDisplay() {
  const { cartItems, updateQuantity, removeItem, clearCart } = useCart();
  if (cartItems.length === 0) {
    return <h2 className="empty-cart">Your Cart is Empty!</h2>;
  }

  return (
    <div>
      <button
        className="clear-cart-btn"
        onClick={() => {
          clearCart();
        }}
      >
        Clear Cart
      </button>{" "}
      {cartItems.map((item) => {
        return (
          <div className="cart-item" key={item._id}>
            <img
              src={item.productId.image}
              alt={item.productId.name}
              width="120"
            />

            <div>
              <h3>{item.productId.name}</h3>

              <p>Price: ₹{item.productId.price}</p>

              <div className="quantity">
                <button
                  onClick={() => {
                    item.quantity === 1
                      ? removeItem(item._id)
                      : updateQuantity(item, item.quantity - 1);
                  }}
                >
                  -
                </button>
                <p>{item.quantity}</p>
                <button
                  onClick={() => {
                    updateQuantity(item, item.quantity + 1);
                  }}
                >
                  +
                </button>
                <button
                  onClick={() => {
                    removeItem(item._id);
                  }}
                >
                  🗑️
                </button>
              </div>
              <p>Subtotal: ₹{item.productId.price * item.quantity}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default cartDisplay;
