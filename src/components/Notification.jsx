// Shows a banner alert for customers expiring within 3 days
const Notification = ({ customers }) => {
  const expiringSoon = customers.filter((c) => c.status === "Expiring Soon");

  if (expiringSoon.length === 0) return null;

  return (
    <div className="notification-banner">
      <span className="notif-icon">🔔</span>
      <strong>Reminder:</strong>{" "}
      {expiringSoon.map((c, i) => (
        <span key={c._id}>
          <strong>{c.name}</strong> ({c.mobile}) expires soon
          {i < expiringSoon.length - 1 ? " | " : ""}
        </span>
      ))}
    </div>
  );
};

export default Notification;
