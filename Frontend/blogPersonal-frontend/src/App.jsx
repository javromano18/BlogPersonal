import { useState } from "react";
import "./App.css";
import PostList from "./components/PostList";
import CreatePost from "./components/CreatePost";
// 1. Importamos el Toaster (el contenedor de las notificaciones)
import { Toaster } from "sonner";

function App() {
  const [refresh, setRefresh] = useState(0);
  const [postToEdit, setPostToEdit] = useState(null);

  const handleRefresh = () => setRefresh((prev) => prev + 1);

  const handleEditClick = (post) => {
    setPostToEdit(post);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    // Aseguramos que el fondo ocupe toda la pantalla
    <div className="App bg-slate-950 min-h-screen">
      
      {/* 2. Configuramos el Toaster: modo oscuro y arriba a la derecha */}
      <Toaster position="top-right" richColors theme="dark" closeButton />

      <div className="container mx-auto">
        <CreatePost 
          onPostCreated={handleRefresh} 
          postToEdit={postToEdit} 
          setPostToEdit={setPostToEdit} 
        />

        <div className="max-w-3xl mx-auto px-4 my-8">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent"></div>
        </div>

        <PostList key={refresh} onEditClick={handleEditClick} />
      </div>
    </div>
  );
}

export default App;