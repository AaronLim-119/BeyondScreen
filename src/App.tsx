import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";

function App() { // declares a React function components
  return ( // determines what the component displays
    <div> {/* container for the elements */}
      <Navbar/>
      <main id="home">
        <Hero/>
      </main>
    </div>
  );
}

export default App; // allows other files to import the App component
