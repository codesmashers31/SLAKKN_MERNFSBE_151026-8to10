import EmailField from "./EmailField";

const applications = [
  { id: "LN-101", customer: "Arun", status: "Approved" },
  { id: "LN-102", customer: "Priya", status: "Under review" },
];

export default function ApplicationHistory() {
  return (
    <section>
      <h2>Application History</h2>

      <ul>
        {applications.map(({ id, customer, status }) => (
          <li key={id}>
            {id} — {customer} — {status}
          </li>
        ))}
          </ul>
          
          <EmailField/>
    </section>
  );
}