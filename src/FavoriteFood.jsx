// A DEFAULT export: the one main thing this file shares.
// Import it without curly braces:  import FavoriteFood from "./FavoriteFood.jsx";
function FavoriteFood() {
  // JSX spread over several lines goes inside ( ) and needs ONE outer element
  return (
    <section>
      <h2>My favourite food</h2>
      <p>Belgian fries from a fritkot, with sauce samouraï.</p>
    </section>
  );
}

export default FavoriteFood;
