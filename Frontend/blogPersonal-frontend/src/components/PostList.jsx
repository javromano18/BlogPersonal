import { useEffect, useState } from "react";
import { getAllPosts, deletePost } from "../services/postService";
import { toast } from "sonner";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

const PostList = ({ onEditClick }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getAllPosts();
        setPosts(data);
      } catch (error) {
        console.error("Error al traer los posts:", error);
        toast.error("No se pudieron cargar las publicaciones");
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    const toastId = toast.loading("Eliminando publicación...");

    try {
      await deletePost(id);

      setPosts(posts.filter((p) => p.id !== id));

      toast.success("Publicación eliminada correctamente", { id: toastId });
    } catch (error) {
      console.error("Error al eliminar:", error);
      toast.error("No se pudo eliminar el post", { id: toastId });
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <p className="text-blue-500 font-bold animate-pulse">
          Cargando publicaciones...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-950 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-white mb-8 text-center">
          Blog <span className="text-blue-500">Personal</span>
        </h1>

        {posts.length === 0 ? (
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 text-center text-slate-400">
            No hay publicaciones aún. ¡Crea la primera!
          </div>
        ) : (
          <div className="grid gap-6">
            {posts.map((post) => (
              <article
                key={post.id}
                className="bg-slate-900 rounded-xl shadow-xl border border-slate-800 hover:border-slate-700 transition-all group overflow-hidden"
              >
                {/* Contenedor de Imagen (Solo se muestra si existe) */}
                {post.imageUrl && (
                  <div className="w-full h-64 overflow-hidden border-b border-slate-800">
                    <img
                      src={`http://localhost:8080/uploads/${post.imageUrl}`}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6">
                  {/* Fecha de creación */}
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                      {post.creationDate
                        ? new Date(post.creationDate).toLocaleDateString(
                            "es-ES",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            },
                          )
                        : "Reciente"}
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-blue-400 mb-2 group-hover:text-blue-300 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-slate-300 leading-relaxed mb-4">
                    {post.content}
                  </p>

                  <div className="flex justify-between items-center border-t border-slate-800 pt-4">
                    <span className="text-sm font-medium text-slate-500">
                      Por:{" "}
                      <span className="text-slate-300 italic">
                        {post.author?.username || "Anónimo"}
                      </span>
                    </span>

                    <div className="flex gap-3">
                      <button
                        onClick={() => onEditClick(post)}
                        className="text-blue-400 hover:text-white hover:bg-blue-600 border border-blue-900/50 px-4 py-1.5 rounded-lg text-sm font-bold transition-all active:scale-90"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => {
                          toast("¿Seguro que quieres eliminar este post?", {
                            action: {
                              label: "Eliminar",
                              onClick: () => handleDelete(post.id),
                            },
                          });
                        }}
                        className="text-red-400 hover:text-white hover:bg-red-600 border border-red-900/50 px-4 py-1.5 rounded-lg text-sm font-bold transition-all active:scale-90"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostList;
