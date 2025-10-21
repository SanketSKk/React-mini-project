export const userData = {
  empId: 1,
  name: "Sanket",
  address: "Shikrapur",
};

export default function User() {
  return (
    <>
      <h1>User Information</h1>
      <ol>
        <li>{userData.empId}</li>
        <li>{userData.name}</li>
        <li>{userData.address}</li>
      </ol>
    </>
  );
}
