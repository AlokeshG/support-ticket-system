export default function TicketList({tickets}) {
  return (
    <div>
      {tickets.map(t => (
        <div key={t.id}>
          <h3>{t.title}</h3>
          <p>{t.description.slice(0,100)}...</p>
          <p>{t.category} | {t.priority} | {t.status}</p>
        </div>
      ))}
    </div>
  );
}