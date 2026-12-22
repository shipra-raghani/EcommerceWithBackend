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

export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.find({ userId }).populate("productId");

    res.status(200).json({
      success: true,
      cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const cartItem = await Cart.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Product removed from cart successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const updateCartQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { quantity } = req.body;
    const { id } = req.params;

    const cartItem = await Cart.findOne({
      _id: id,
      userId,
    });

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    cartItem.quantity = quantity;

    await cartItem.save();

    res.status(200).json({
      message: "Quantity updated successfully",
      cart: cartItem,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
export const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    await Cart.deleteMany({ userId: userId });

    res.status(200).json({
      message: "Cart cleared successfully!",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};
