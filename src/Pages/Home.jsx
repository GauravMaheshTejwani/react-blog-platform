import React from 'react'
import Header from '../components/Header'
import Blogs from '../components/Blogs'
import Pagination from '../components/Pagination'

export default function Home() {
  return (
    <div>
        <Header></Header>
        <div className='mt-[76px] mb-[76px]'>
          <Blogs></Blogs>
        </div>
        <Pagination></Pagination>
    </div>
  )
}
