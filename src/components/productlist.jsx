import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router';
import './productlist.css'

const productlist = () => {
    const [product,setproduct] = useState([]);
    const [search,setsearch] = useState("");
    const showproduct=()=>{
        axios.get("https://worksheet-catalogue.mashupstack.com/products")
        .then(res=>setproduct(res.data))
    }
    const deleteproduct=(id)=>{
        axios.delete(`https://worksheet-catalogue.mashupstack.com/products/${id}`)
        .then(()=>showproduct())
    }
    useEffect(()=>{
        showproduct();
    },[])

  return (
    <>
    <div className='container' >
        <h1 className='productlisth1'>productlist</h1>

        <input className='search' type='text' value={search} onChange={(e)=>  setsearch(e.target.value)}  placeholder='search for a product..' />
        <table className='table table-bordered mt-4'>
            <thead  >
                <tr>
                <th>name</th>
                <th>price</th>
                <th>category</th>
                <th>quantity</th>
                <th>action</th>
            </tr>
            </thead>

            <tbody>
                {product.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()))
                .map(product=>
                    <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.price}</td>
                        <td>{product.category}</td>
                        <td>{product.quantity}</td>
                        <td>
                            <Link to={`/editproduct/${product.id}`} 
                            className='btn btn-success'
                            >
                            edit
                            </Link>
                            <button onClick={()=>deleteproduct(product.id)} className='btn btn-danger' >
                                delete
                            </button>
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
    </div>
    
    </>
    
  )
}
export default productlist
