export default function CoreConcept({ image, title, description }) {
  console.log(title);
  return (
    <>
      <li>
        <img src={image} />
        <h3>{title}</h3>
        <p>{description}</p>
      </li>
    </>
  );
}
