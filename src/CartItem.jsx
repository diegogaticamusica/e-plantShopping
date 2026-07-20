import { useSelector, useDispatch } from 'react-redux';
import { removeItem, incrementItem, decrementItem } from './CartSlice';
import { Link } from 'react-router-dom';
import './CartItem.css';

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const parsePrice = (cost) => {
    return parseFloat(cost.replace('$', ''));
  };

  const totalCost = cartItems.reduce((total, item) => {
    return total + parsePrice(item.cost) * item.quantity;
  }, 0);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h1 className="cart-title">Your Shopping Cart</h1>
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Your Shopping Cart</h1>
      <div className="cart-items">
        {cartItems.map((item) => (
          <div key={item.name} className="cart-item-card">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-details">
              <h3 className="cart-item-name">{item.name}</h3>
              <p className="cart-item-unit-price">Unit Price: {item.cost}</p>
              <p className="cart-item-subtotal">
                Subtotal: ${(parsePrice(item.cost) * item.quantity).toFixed(2)}
              </p>
              <div className="cart-item-quantity">
                <button
                  className="quantity-btn"
                  onClick={() => dispatch(decrementItem(item.name))}
                >
                  -
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button
                  className="quantity-btn"
                  onClick={() => dispatch(incrementItem(item.name))}
                >
                  +
                </button>
              </div>
              <button
                className="delete-btn"
                onClick={() => dispatch(removeItem(item.name))}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-summary">
        <p className="cart-total-items">Total Items: {totalItems}</p>
        <p className="cart-total-cost">Total Cost: ${totalCost.toFixed(2)}</p>
        <div className="cart-actions">
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
          <button
            className="checkout-btn"
            onClick={() => alert('Coming Soon!')}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
