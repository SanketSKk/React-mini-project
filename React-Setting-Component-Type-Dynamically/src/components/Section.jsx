export default function Section({ tittle, children, ...props }) {
  console.log(props);
  return (
    <section {...props}>
      <h2>{tittle}</h2>
      {children}
    </section>
  );
}
