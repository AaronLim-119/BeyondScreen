import Navbar from "./components/Navbar.tsx";

function App() { // declares a React function components
  return ( // determines what the component displays
    <div> {/* container for the elements */}
      <Navbar/>
      <main id="home">
        <h1>Beyond Screen</h1>
        <p>Go beyond the ordinary.</p>
        <button>Explore Movies</button>
      </main>
    </div>
  );
}

export default App; // allows other files to import the App component
