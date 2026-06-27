import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';

export default function UserTable({ users, deletingId, onEdit, onDelete }) {
  if (users.length === 0) {
    return <p className="empty-state">No users to display yet.</p>;
  }

  return (
    <div className="table-shell">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td data-label="Name">
                <strong>{user.name}</strong>
              </td>
              <td data-label="Email">{user.email}</td>
              <td data-label="Phone">{user.phone}</td>
              <td data-label="Actions">
                <div className="action-row">
                  <Link className="icon-button" to={`/users/${user.id}`} aria-label={`View ${user.name}`}>
                    <Eye size={17} />
                  </Link>
                  <button className="icon-button" type="button" onClick={() => onEdit(user)} aria-label={`Edit ${user.name}`}>
                    <Pencil size={17} />
                  </button>
                  <button
                    className="icon-button danger"
                    type="button"
                    onClick={() => onDelete(user)}
                    disabled={deletingId === user.id}
                    aria-label={`Delete ${user.name}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
