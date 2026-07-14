import React,{useState, useEffect} from 'react'
import ProductCard from '../components/ProductCard';

function Product() {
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
},[])

  return (
    <>
   
      <div>
      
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

export default Product