import { useParams } from "react-router-dom";
import {blogPosts} from "./blogData";

const BlogDetail = () => {
  const { id } = useParams();
  const blog = blogPosts.find((item) => item.id === parseInt(id ?? ""));
  if (!blog) return <p>Blog not found</p>;

  return (
    <div className="blog-detail">
      <img src={blog.image} alt={blog.title} />
      <h2>{blog.title}</h2>
      <p>{blog.fullContent}</p>
    </div>
  );
};

export default BlogDetail;
