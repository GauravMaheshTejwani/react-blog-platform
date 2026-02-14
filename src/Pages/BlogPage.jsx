import React, { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import Header from "../components/Header";
import Spinnner from "../components/Spinnner";
import BlogDetails from "../components/BlogDetails";

function BlogPage() {
  const [blog, setBlog] = useState(null);
  const [relatedblogs, setRelatedBlogs] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { loading, setLoading } = useContext(AppContext);
  const blogId = location.pathname.split("/").at(-1);

  const NewBaseUrl = "https://codehelp-apis.vercel.app/api/get-blog";

  async function fetchRelatedBlogPosts() {
    setLoading(true);
    let url = `${NewBaseUrl}?blogId=${blogId}`;
    try {
      const resp = await fetch(url);
      const data = await resp.json();
      console.log("data", data);
      setBlog(data.blog);
      setRelatedBlogs(data.relatedBlogs);
    } catch (error) {
      console.log(error);
      setBlog(null);
      setRelatedBlogs([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    if (blogId) {
      fetchRelatedBlogPosts();
    }
  }, [location.pathname]);

  return (
    <div >
      <Header />
      <div className='w-11/12 max-w-[525px] flex justify-center items-center gap-3 mt-[90px]'>
        <button className='border-2 rounded-md border-[#dfdfdf] py-1 px-4 hover:bg-[#efefef] transition-all' onClick={() => navigate(-1)}>Back</button>
      </div>
      {loading ? (
        <div className="min-h-[80vh] w-full flex justify-center items-center">
          <Spinnner />
        </div>
      ) : blog ? (
        <div className="flex flex-col gap-y-10 max-w-2xl mx-auto mt-[26px] mb-[26px]">
          <BlogDetails post={blog} />
          <h2 className="font-bold text-2xl">Related Blogs</h2>
          {
           relatedblogs?.map((post) => (
            <div key={post.id} >
              <BlogDetails post={post} />
            </div>
          ))}
        </div>
      ) : (
        <div>
          <p>No Blog Found</p>
        </div>
      )}
    </div>
  );
}

export default BlogPage;
