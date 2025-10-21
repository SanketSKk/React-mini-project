export default function TabButton({ children, onSelect }) {
  function handleOnClickEvent() {
    console.log("Hello");
  }
  return (
    <li>
      <button onClick={onSelect}>{children}</button>
    </li>
  );
}
