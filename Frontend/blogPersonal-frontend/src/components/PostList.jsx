import { useEffect, useState } from 'react';
import { getAllPosts } from '../services/postService';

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

    if (loading) return <p>Cargando publicaciones...</p>;

    return (
        <div className="container">
            <h1>Blog Personal</h1>
            {posts.length === 0 ? (
                <p>No hay publicaciones aún. ¡Crea la primera!</p>
            ) : (
                posts.map(post => (
                    <article key={post.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
                        <h2>{post.title}</h2>
                        <p>{post.content}</p>
                        <small>Publicado por: {post.author.username}</small>
                    </article>
                ))
            )}
        </div>
    );
};

export default PostList;