import { useState, useEffect } from "react";
import { createPost, updatePost } from "../services/postService";
import { toast } from "sonner";

const CreatePost = ({ onPostCreated, postToEdit, setPostToEdit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    if (postToEdit) {
      setTitle(postToEdit.title);
      setContent(postToEdit.content);
    } else {
      setTitle("");
      setContent("");
      setImage(null);
    }
  }, [postToEdit]);

const handleSubmit = async (e) => {
    e.preventDefault();

    const toastId = toast.loading(
      postToEdit ? "Actualizando publicación..." : "Publicando..."
    );

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);

    if (image) {
      formData.append("image", image);
    }

    try {
      if (postToEdit) {
        await updatePost(postToEdit.id, formData);
        
        toast.success("¡Publicación actualizada!", { 
          id: toastId 
        });
        
        setPostToEdit(null);
      } else {
        await createPost(formData, 1);

        toast.success("¡Entrada publicada!", {
          id: toastId,
          description: "Tu nuevo post ya está disponible.",
        });
      }

      setTitle("");
      setContent("");
      setImage(null);
      
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = "";

      if (onPostCreated) onPostCreated();

    } catch (error) {
      console.error("Error detallado:", error.response?.data || error.message);
      toast.error("Error al guardar: " + (error.response?.data?.message || "Error de conexión"), { 
        id: toastId 
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 mb-10">
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-800 transition-all"
      >
        <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center">
          {postToEdit ? "Editar publicación" : "¿En qué estás pensando?"}
        </h3>
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Título de la publicación..."
            className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-900 outline-none transition-all font-semibold text-lg placeholder-slate-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="¿Qué quieres compartir hoy?"
            rows="4"
            className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-800 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-900 outline-none transition-all resize-none placeholder-slate-500"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <div className="space-y-2">
            <label className="text-sm text-slate-400 ml-1">
              Imagen de portada (opcional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-500 cursor:pointer bg-slate-800 rounded-xl border border-slate-700 p-1"
            />
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              className={`w-full font-bold py-3 rounded-xl shadow-md transition-all transform active:scale-95 ${
                postToEdit
                  ? "bg-green-600 hover:bg-green-500 shadow-green-900/20"
                  : "bg-blue-600 hover:bg-blue-500 shadow-blue-900/50"
              } text-white`}
            >
              {postToEdit ? "Guardar cambios" : "Publicar entrada"}
            </button>

            {postToEdit && (
              <button
                type="button"
                onClick={() => setPostToEdit(null)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2 rounded-xl transition-all"
              >
                Cancelar edición
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
