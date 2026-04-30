import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import PostList from "./components/PostList";
import CreatePost from "./components/CreatePost";

function App() {
  const [count, setCount] = useState(0);
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="App">
      <CreatePost onPostCreated={() => setRefresh((prev) => prev + 1)} />
      <PostList key={refresh} />
    </div>
  );
}

export default App;
