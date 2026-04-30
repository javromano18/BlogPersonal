import { useEffect, useState } from "react";
import { getAllPosts, deletePost } from "../services/postService";

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getAllPosts();
        setPosts(data);
      } catch (error) {
        console.error("Error al traer los posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este post?")) {
      try {
        await deletePost(id);
        setPosts(posts.filter((p) => p.id !== id));
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    }
  };

  if (loading) return <p>Cargando publicaciones...</p>;
  return (
    <div className="container">
      <h1 className="text-3xl font-bold underline text-blue-600">Blog Personal</h1>
      {posts.length === 0 ? (
        <p>No hay publicaciones aún. ¡Crea la primera!</p>
      ) : (
        posts.map((post) => (
          <article
            key={post.id}
            style={{
              border: "1px solid #ccc",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h2>{post.title}</h2>
            <p>{post.content}</p>
            <small>Publicado por: {post.author.username}</small>

            <button
              onClick={() => handleDelete(post.id)}
              style={{
                color: "white",
                margin: "5px",
                cursor: "pointer",
                backgroundColor: "red",
                border: "1px solid",
                borderRadius: "5px",
                padding: "5px ",
              }}
            >
              Eliminar
            </button>
          </article>
        ))
      )}
    </div>
  );
};

export default PostList;
