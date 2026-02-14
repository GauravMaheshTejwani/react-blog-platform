import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Spinnner from "./Spinnner";
import Card from "./Card";
import BlogDetails from "./BlogDetails";

function Blogs() {
  const { posts, loading } = useContext(AppContext);

  return (
    <div className="flex flex-col gap-y-10 max-w-2xl mx-auto ">
      {loading ? (
        <div className="min-h-[80vh] w-full flex justify-center items-center">
          <Spinnner></Spinnner>
        </div>
      ) : posts.length === 0 ? (
        <div>
          <p>No post found</p>
        </div>
      ) : (
        posts.map((post) => (
            <BlogDetails key={post.id} post={post} />
        ))
      )}
    </div>
  );
}

export default Blogs;
