import React, { useEffect } from 'react'
import { TbMathGreater } from 'react-icons/tb'
import { Link, useParams } from 'react-router'
import { useState } from 'react';

function ProductDetail() {
    const params = useParams();
    console.log(params.id);

    const [product, setProduct]= useState([]);

     useEffect(() => {
          //async and await
      
          async function dataFecth() {
            // const res = await fetch("https://akestoreapi.com/products")
            // const data = await res.json();
            // console.log(data)
            //axios
      
            await fetch(`https://fakestoreapi.com/products/${params.id}`)
              .then(response => response.json())
              .then(data => {
                console.log(data)
                setProduct(data)
              })
              .catch(err => console.log(`Error Connetions ${err.message}`))
      
          }
          dataFecth()
    },[])
    
    return (
        <div className='bg-blue-200 w-7xl h-screen mx-auto'>
            <div>
                <span className='flex items-center gap-2'>
                    <Link to='/'>Home</Link>
                    <TbMathGreater />
                    <Link to='/product'> Product </Link>
                    <TbMathGreater />
                    Title
                </span>
            </div>
            <div className='flex max-w-7xl'>
                <div className='bg-pink-500 w-[50%] flex justify-center items-center'>
                    <div className='bg-gray-400 h-125'>
                          <img className='w-full h-full'
                        src={product.image} alt="" />
                    </div>
                </div>
                <div className='bg-blue-700 w-[50%] h-125'>
                    <h2>{product.category} </h2>
                    <h2>{product.title}</h2>
                    <p>{product.price}</p>
                </div>
            </div>
        </div>
    )
}

export default ProductDetail