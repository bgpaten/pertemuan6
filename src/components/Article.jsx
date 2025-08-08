import { useState } from "react";
import postsData from "../posts.json";
import Search from "./Search";

const Article = () => {
  const [posts, setPosts] = useState(postsData);
  const [totalPost, setTotalPosts] = useState(postsData.length);

  const onChangeSearch = (searchTerm) => {
    console.log(searchTerm);
    const filteredData = postsData.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setPosts(filteredData);
    setTotalPosts(filteredData.length);
  };

  return (
    <div>
      {/* Menggunakan lifting state */}
      <Search onSearchChange={onChangeSearch} totalPost={totalPost} />
      {posts.map((post, index) => (
        <div key={index}>
          <h3>{post.title}</h3>
          <small>
            {post.author} - Date: {post.date} tags: {post.tags}
          </small>
        </div>
      ))}
    </div>
  );
};

export default Article;
