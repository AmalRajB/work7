import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { useParams,useNavigate } from 'react-router-dom'
import './edit.css'

const editproduct = () => {
    const {id}= useParams()
    const navigate = useNavigate()

    const [change,setchange] = useState(
        {name:"",
         price:"",
         category:"",
         quantity :"",}  
        
    );
    useEffect(()=>{
        axios.get(`https://worksheet-catalogue.mashupstack.com/products/${id}`)
        .then(res=>setchange(res.data))
    },[id])

    const handlesubmit=(e)=>{
        e.preventDefault();
        axios.put(`https://worksheet-catalogue.mashupstack.com/products/${id}`, change)
        navigate('/')
    }


  return (
    <>

    <div className='container'>
        <h1 className='edititemh1'>edit item</h1>
        <form onSubmit={handlesubmit}>
            <input type='text' value={change.name} onChange={(e)=>setchange({...change, name:e.target.value})}/> <br />
            <input type='number' value={change.price} onChange={(e)=>setchange({...change, price:parseFloat(e.target.value)})}/> <br />
            <input type='text' value={change.category} onChange={(e)=>setchange({...change,category:e.target.value})}/> <br />
            <input type='number' value={change.quantity} onChange={(e)=>setchange({...change, quantity:parseFloat(e.target.value)})}/> <br />
            <button className='btn btn-primary' >edit</button>
 
        </form>
    </div>
    
    </>
  )
}
export default editproduct
