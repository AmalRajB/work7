import axios from 'axios'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import './edit.css'

const addproduct = () => {
    const navigate = useNavigate()
    const [form ,setform] = useState({
        name:"",
        price:"",
        category:"",
        quantity:"",

    });
    const handlesubmit=(e)=>{
        e.preventDefault();
        axios.post("https://worksheet-catalogue.mashupstack.com/products",form)
        .then(()=>navigate('/'))
        .catch(err=> console.log(err))
    };

  return (
    <>
    <div className='container'>
        <h1 className='additemh1'>Add item</h1>
        <form onSubmit={handlesubmit}>
            <input type='text' placeholder='product name' required onChange={(e)=>setform({...form, name:e.target.value})}/> <br />
            <input type='number' placeholder='product price' required onChange={(e)=>setform({...form, price:parseFloat(e.target.value)})}/> <br />
            <input type='text' placeholder='product category' required onChange={(e)=>setform({...form, category:e.target.value})}/> <br />
            <input type='number' placeholder='product quantity' required onChange={(e)=>setform({...form, quantity:parseFloat(e.target.value)})}/> <br />
            <button className='btn btn-primary'>add</button>

        </form>
    </div>
    
    </>
  )
}
export default addproduct
