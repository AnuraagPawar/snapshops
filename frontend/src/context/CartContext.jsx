import React, { createContext, useContext, useReducer } from 'react';

const CartState = createContext();
const CartDispatch = createContext();

const initial = {
  cartItems: JSON.parse(localStorage.getItem('cartItems')) || []
};

function reducer(state, action){
  switch(action.type){
    case 'ADD': {
      const item = action.payload;
      const exist = state.cartItems.find(i => i.product === item.product);
      let newItems;
      if (exist) newItems = state.cartItems.map(i => i.product === exist.product ? item : i);
      else newItems = [...state.cartItems, item];
      localStorage.setItem('cartItems', JSON.stringify(newItems));
      return { ...state, cartItems: newItems };
    }
    case 'REMOVE': {
      const newItems = state.cartItems.filter(i => i.product !== action.payload);
      localStorage.setItem('cartItems', JSON.stringify(newItems));
      return { ...state, cartItems: newItems };
    }
    case 'CLEAR': {
      localStorage.removeItem('cartItems');
      return { ...state, cartItems: [] };
    }
    default: throw new Error('Unknown action');
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initial);
  return (
    <CartState.Provider value={state}>
      <CartDispatch.Provider value={dispatch}>
        {children}
      </CartDispatch.Provider>
    </CartState.Provider>
  );
};

export const useCart = () => [useContext(CartState), useContext(CartDispatch)];
