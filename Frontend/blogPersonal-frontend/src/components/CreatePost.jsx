import { useState, useEffect } from "react";
import { createPost, updatePost } from "../services/postService"; // Asegúrate de importar updatePost
import { toast } from "sonner";

const CreatePost = ({ onPostCreated, postToEdit, setPostToEdit }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (postToEdit) {
      setTitle(postToEdit.title);
      setContent(postToEdit.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [postToEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const toastId = toast.loading(
      postToEdit ? "Actualizando publicación..." : "Publicando...",
    );

    try {
      if (postToEdit) {
        await updatePost(postToEdit.id, { title, content });
        toast.success("¡Publicación actualizada!", {
          id: toastId,
          description: "Los cambios se guardaron correctamente.",
        });

        setPostToEdit(null);
      } else {
        await createPost({ title, content }, 1);

        toast.success("¡Entrada publicada!", {
          id: toastId,
          description: "Tu nuevo post ya está disponible.",
        });
      }

      setTitle("");
      setContent("");
      onPostCreated();
    } catch (error) {
      console.error("Error detallado:", error.response?.data || error.message);

      toast.error("Error al guardar", {
        id: toastId,
        description:
          error.response?.data?.message ||
          "No se pudo conectar con el servidor.",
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

          <div className="flex flex-col gap-2">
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
