import React from 'react'
import { Link } from 'react-router'
function ProductCard({ id, image, title, price }) {
  return (
    <>
      <Link
        to={`/product/${id}`}
        key={id}
        className=" min-w-62  w-[22%]  h-90  rounded-xl border shadow-[0px_0px_8px_pink] hover:shadow-[0px_0px_4px_blue] ">
        {/* Card */}
        <div className='p-7'>
          <img src={image} alt="" className='h-60 w-full hover:-translate-y-3 transition-all duration-300 ' />
        </div>
        <div>
          <p className='line-clamp-1 font-bold'>{title}</p>
          <p className='text-red-500 font-bold'>{price}</p>
        </div>
      </Link>
    </>

  )
}

export default ProductCard