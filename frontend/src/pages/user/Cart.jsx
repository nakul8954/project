import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import { getCart, updateCartItem, removeCartItem } from "../../services/cart";

function Cart() {
  const [cart,setCart]=useState(null);
  const [loading,setLoading]=useState(true);

  const fetchCart=async()=>{
    try{
      const c=await getCart();
      setCart(c);
    }finally{setLoading(false);}
  };

  useEffect(()=>{fetchCart();},[]);

  const changeQty=async(id,qty)=>{
    if(qty<1) return;
    await updateCartItem(id,qty);
    fetchCart();
  };

  const remove=async(id)=>{
    await removeCartItem(id);
    fetchCart();
  };

  const total=useMemo(()=>{
    if(!cart?.items) return 0;
    return cart.items.reduce((s,i)=>s+i.product.price*i.quantity,0);
  },[cart]);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        {loading ? <p>Loading...</p> :
        !cart || cart.items.length===0 ? <h2>Your Cart is Empty</h2> :
        <>
        {cart.items.map(item=>(
          <div key={item._id} className="flex gap-6 border rounded-lg p-4 mb-4 items-center">
            <img src={item.product.images?.[0]?.url} alt={item.product.name} className="w-28 h-28 object-cover rounded"/>
            <div className="flex-1">
              <h2 className="font-bold text-xl">{item.product.name}</h2>
              <p>₹{item.product.price}</p>
              <p>Size: {item.size}</p>
              <p>Color: {item.color}</p>
              <div className="flex gap-3 mt-2 items-center">
                <button onClick={()=>changeQty(item._id,item.quantity-1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={()=>changeQty(item._id,item.quantity+1)}>+</button>
              </div>
            </div>
            <button onClick={()=>remove(item._id)} className="bg-red-600 text-white px-4 py-2 rounded">Remove</button>
          </div>
        ))}
        <div className="text-right">
          <h2 className="text-2xl font-bold">Total: ₹{total}</h2>
          <Link to="/checkout">
            <button className="mt-4 bg-black text-white px-6 py-3 rounded">Proceed To Checkout</button>
          </Link>
        </div>
        </>}
      </div>
    </Layout>
  );
}
export default Cart;
