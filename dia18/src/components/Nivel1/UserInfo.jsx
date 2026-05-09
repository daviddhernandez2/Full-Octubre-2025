import { useUser } from "../../context/UserContext.jsx";

export default function UserInfo() {
  const { username } = useUser();

  return (
    <div className="widget">
      <h3 className="widget-title">UserContext</h3>
      <p className="widget-label">Usuario actual</p>
      <p className="widget-value">{username}</p>
      <p className="widget-caption">
        Este valor viene del <code>UserContext</code>.
      </p>
    </div>
  );
}