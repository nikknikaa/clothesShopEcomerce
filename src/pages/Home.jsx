import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';

function Home() {
  // for map
  const [products, SetProduct] = useState([]);
  useEffect(() => {
    //async and await

    async function dataFecth() {
      // const res = await fetch("https://akestoreapi.com/products")
      // const data = await res.json();
      // console.log(data)
      //axios

      await fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
          console.log(data)
          SetProduct(data)
        })
        .catch(err => console.log('Error Connetions'))

    }
    dataFecth()



  }, [])

  return (
    <>
      <div>
        {/* section 1 */}
        <div className='bg-pink-100 max-w-7xl h-screen mx-auto flex justify-center items-center'>
          <div className='text-center w-[500px] h-[200px]'>
            <h3 className=' text-2xl font-bold px-3 py-1 rounded'>
              New Collection
            </h3>
            <h1 className='text-5xl font-bold mt-2'>
              Luxury Without Labels</h1>
            <p className='text-2xl mt-3 '> Explore new-in product and best sellers</p>
            <button className=' font-bold bg-pink-400 px-5 py-2 mt-3 rounded-3xl'> View Collection </button>
          </div>
        </div>
        {/* section2 */}
        <div className='  max-w-7xl mx-auto'>
          <div className='text-center'>
            <h2 className='font-bold text-3xl'>Best Selling</h2>
            <p className='text-lg '>Explore our best selling Products</p>
          </div>

          {/* Product */}
          <div>
            <div className='flex justify-around flex-wrap gap-y-6 px-22 mt-4'>
              {products.map(pro => (
              <ProductCard
              id={pro.id}
              key={pro.id}
              image={pro.image}
              title={pro.title}
              price={pro.price}
              />
            ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home