export default function Tabs({ children, buttons, buttonContainer }) {
  const BottonContainer = buttonContainer;
  console.log(BottonContainer);

  return (
    <>
      <BottonContainer>{buttons}</BottonContainer>
      {children}
    </>
  );
}
