import React from "react";
import { ListGroup, Button } from "react-bootstrap";

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div>
      <h5>Your Cart</h5>
      <ListGroup>
        {cart.map((item, index) => (
          <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
            {item.name} - ₹{item.price}
            <Button size="sm" variant="danger" onClick={() => removeFromCart(index)}>Remove</Button>
          </ListGroup.Item>
        ))}
      </ListGroup>
      <h6 className="mt-3">Total: ₹{total}</h6>
    </div>
  );
}

export default Cart;
