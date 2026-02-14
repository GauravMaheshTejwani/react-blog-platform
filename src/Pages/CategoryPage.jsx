import React from 'react'
import Header from '../components/Header'
import { useLocation, useNavigate } from "react-router-dom"
import Blogs from "../components/Blogs";
import Pagination from "../components/Pagination";

function CategoryPage() {
    const navigate = useNavigate();
    const location =useLocation();
    const category = location.pathname.split("/").at(-1);
    return (
        <div>
            <Header/>
            <div className='w-11/12 max-w-[650px] flex justify-center items-center gap-3 mt-[90px] '>
                <button  className='border-2 rounded-md border-[#dfdfdf] py-1 px-4 hover:bg-[#efefef] transition-all' onClick={() => navigate(-1)}>Back</button>
                <h2 className='font-bold text-xl'>
                    Blogs on {" "}
                    <span>{category}</span>
                </h2>
            </div>
            <div className='mt-[30px] mb-[76px]'>
                <Blogs/>
            </div>
            <Pagination/>
        </div>
    )
}

export default CategoryPage