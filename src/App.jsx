import Clock from "./Clock.jsx";
import Greeting from "./Greeting.jsx";
import FavoriteFood from "./FavoriteFood.jsx";
import { Chess, Coding, Running } from "./Hobbies.jsx";
import Person from "./Person.jsx";
import './App.css'

// App is now the "page": it shows the other components, one after another.
// <> and </> (a Fragment) group them, because a component must return ONE element.
function App() {
  return (
    <>
      <h1>Hello, World</h1>
      <Clock />
      <Greeting />
      <FavoriteFood />
      <section>
        <h2>My hobbies</h2>
        <Chess />
        <Coding />
        <Running />
      </section>
      <Person />
    </>
  );
}

export default App
