import React, { useEffect } from 'react'
import Navbar from './Navbar.jsx'
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../features/shopcart/productSlice.js';
import { addToCart } from '../features/shopcart/cartSlice.js';

const Shoppingwindow = () => {
    const {items:products, status} = useSelector((state) => state.products);
    const dispatch = useDispatch();
    useEffect(()=>{
        if(status === 'idle'){
            dispatch(fetchProducts())
        }
    },[status]);
    if(status === 'loading') return <p>Loading........</p>
    if(status === 'failed') return <p>Something went wrong......</p>
    return (
    <>
    <Navbar/>
    <input type="text" placeholder='search product' style={{width: '300px' , padding:'8px', fontSize:'16px', marginTop:'20px ', marginLeft:'550px', borderRadius:'10px'}}/>
    <div className="product-list">
        {products.map(product => (
            <div className='product-card' key={product.id}>
            <img src={product.image} alt={product.title} />
            <h2>{product.title}</h2>
            <p>Price :{product.price}</p>
            <button onClick={()=>{dispatch(addToCart(product))}}>Add to cart</button>
        </div>
        ))}
    </div>
    </>
  )
}

export default Shoppingwindow
