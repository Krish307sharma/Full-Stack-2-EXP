import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";

function App() {
  const path = window.location.pathname;

  let Page;
  if (path === "/about") Page = <About />;
  else if (path === "/contact") Page = <Contact />;
  else Page = <Home />;

  return (
    <div>
      <nav>
        <button onClick={() => (window.location.href = "/")}>
          Home
        </button>
        <button onClick={() => (window.location.href = "/about")}>
          About
        </button>
        <button onClick={() => (window.location.href = "/contact")}>
          Contact
        </button>
      </nav>

      <hr />
      {Page}
    </div>
  );
}

export default App;
