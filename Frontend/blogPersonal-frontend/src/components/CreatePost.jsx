import { useState } from 'react';
import { createPost } from '../services/postService';

const CreatePost = ({ onPostCreated }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Usamos el ID 1 por ahora, luego lo haremos dinámico con el Login
            const newPost = await createPost({ title, content }, 1);
            alert("¡Post publicado con éxito!");
            setTitle('');
            setContent('');
            onPostCreated(newPost); 
        } catch (error) {
            console.error("Error al crear el post:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '20px'}}>
            <h2 style={{fontSize: '25px'}}>Nueva Publicación</h2>
            <div>
                <input 
                    type="text" 
                    placeholder="Título" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    required 
                />
            </div>
            <div style={{ marginTop: '10px' }}>
                <textarea 
                    placeholder="¿En qué estás pensando?" 
                    value={content} 
                    onChange={(e) => setContent(e.target.value)} 
                    required 
                />
            </div>
            <button type="submit" style={{ margin: '10px 0 10px 0' }}>Publicar</button>
            <hr />
        </form>
    );
};

export default CreatePost;