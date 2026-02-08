import React from 'react';

const Cart = (props) => {
    const cart = props.cart;
    const totalPrice = cart.reduce((totalValue, product) => totalValue + product.price, 0);
    return (
        <div>
            <h4>Order Summary</h4>
            <p>Item ordered:{cart.length}</p>
            <p>Total Price: {totalPrice}</p>
        </div>
    );
};

export default Cart;