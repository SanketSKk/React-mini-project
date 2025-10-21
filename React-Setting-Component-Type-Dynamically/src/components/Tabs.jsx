export default function Tabs({ children, buttons, buttonContainer = "menu" }) {
  // default value
  const BottonContainer = buttonContainer;
  console.log(BottonContainer);

  return (
    <>
      <BottonContainer>{buttons}</BottonContainer>
      {children}
    </>
  );
}
