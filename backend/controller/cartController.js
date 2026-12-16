import Cart from "../model/cartModel.js";

export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.body;

    let cartItem = await Cart.findOne({
      userId: userId,
      productId: productId,
    });

    if (cartItem) {
      cartItem.quantity += 1;
      await cartItem.save();
      res.status(201).json({
        message: "Quantity increased",
        cartItem,
      });
    } else {
      cartItem = new Cart({
        userId: userId,
        productId: productId,
        quantity: 1,
      });
      await cartItem.save();
      res.status(201).json({
        message: "Product added to cart successfully",
        cartItem,
      });
    }
  } catch (error) {
    res.status(500).json({
      message: "Error adding product to cart",
      error: error.message,
    });
  }
};
