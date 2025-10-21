import Player from "./components/Player.jsx";

const userName = ["Max", "Small"];

const [firstName, lastName] = ["Max", "Small"];

function App() {
  function greet(greetFn) {
    console.log(greetFn);
    greetFn();
  }
  return (
    <>
      <h1>firstName</h1>
      <h2>lastName</h2>
      {greet(() => console.log("sample"))};
    </>
  );
}

export default App;
