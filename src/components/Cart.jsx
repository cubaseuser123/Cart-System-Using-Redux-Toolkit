import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { applyTempUpdate, removeFromCart, updateTempQyantity } from '../features/shopcart/cartSlice'

const Cart = () => {
  
  const { items: cartItems = [],tempItems, totalPrice } = useSelector(state => state.cart)
  useSelector(state => console.log(state))
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleRemoveItem=(id)=>{
    dispatch(removeFromCart(id))
  }
  
  const handleUpdateQuantity=(id, quantity)=>{
    dispatch(updateTempQyantity({id,quantity}))
  }

  const handleApplyUpdates=()=>{
    tempItems.forEach((item)=>{
      dispatch(applyTempUpdate(item.id))
    })
  }
  return (
    <div className="wrapper">
    <div className='cart-page-container'>
      <div className='cart-container'>
        <h2>Your Cart</h2>
        { cartItems.map((item)=>(
          <div className='cart-item' key={item.id}>
          <img src={item.image} alt={item.title} />
          <div className='cart-item-details'>
            <h3>{item.title}</h3>
            <p>{item.price}</p>
            <div>
              <input type="number" min='1' 
              value={tempItems.find((tempItem)=> tempItem.id === item.id)?.quantity || item.quantity}
              onChange={(e)=> handleUpdateQuantity(item.id, parseInt(e.target.value))}
              />
              <button onClick={handleApplyUpdates}>Update</button>
              <button onClick={()=>handleRemoveItem(item.id)}>Remove</button>
            </div>
          </div>
        </div>))}

        <div className='cart-total'>
          <p>Total : {totalPrice}</p>
        </div>
        <button className='back-button' onClick={()=>{navigate("/")}}>Go back to shop</button>
      </div>
    </div>
    </div>
  )
}

export default Cart
