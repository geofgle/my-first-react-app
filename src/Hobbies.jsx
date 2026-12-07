// NAMED exports: one file can share several components.
// Import them by their exact names, in curly braces:
//   import { Chess, Coding } from "./Hobbies.jsx";

export function Chess() {
  return <p>Chess: I built my own chess engine in C++.</p>;
}

export function Coding() {
  return <p>Coding: learning web development with The Odin Project.</p>;
}


export function Running() {
  return <p>Running: marathons.</p>;
}