import { useState } from "react";

function Person() {
  // One object in state holds everything about the person.
  const [person, setPerson] = useState({
    firstName: "John",
    lastName: "Doe",
    age: 100,
  });

  // The full name is NOT in state: it can be calculated from the two names,
  // so it is always up to date (like a formula in Excel).
  const fullName = person.firstName + " " + person.lastName;

  // Each function below gives React a NEW object:
  // a copy of person (...person) with one value replaced.
  const handleFirstNameChange = (event) => {
    setPerson({ ...person, firstName: event.target.value });
  };

  const handleLastNameChange = (event) => {
    setPerson({ ...person, lastName: event.target.value });
  };

  const handleIncreaseAge = () => {
    setPerson({ ...person, age: person.age + 1 });
  };

  // Controlled inputs: each box shows what is in state (value),
  // and every keystroke puts the new text into state (onChange).
  return (
    <section>
      <h1>{fullName}</h1>
      <h2>{person.age}</h2>
      <p>
        <label>
          First name: <input value={person.firstName} onChange={handleFirstNameChange} />
        </label>
      </p>
      <p>
        <label>
          Last name: <input value={person.lastName} onChange={handleLastNameChange} />
        </label>
      </p>
      <button onClick={handleIncreaseAge}>Increase age</button>
    </section>
  );
}

export default Person;
