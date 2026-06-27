import { useEffect, useMemo, useState } from 'react';
import { RefreshCcw, Search } from 'lucide-react';
import { createUser, deleteUser, getUsers, updateUser } from './api/users';
import LoadingSpinner from './components/LoadingSpinner';
import NoticeBanner from './components/NoticeBanner';
import UserForm from './components/UserForm';
import UserTable from './components/UserTable';

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [notice, setNotice] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  async function loadUsers() {
    try {
      setIsLoading(true);
      setNotice(null);
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      setNotice({ type: 'error', message: error instanceof Error ? error.message : 'Unable to fetch users.' });
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();

    if (!query) {
      return users;
    }

    return users.filter((user) =>
      [user.name, user.email, user.phone].some((field) => field.toLowerCase().includes(query)),
    );
  }, [searchTerm, users]);

  async function handleSubmit(values) {
    try {
      setIsSaving(true);
      setNotice(null);

      if (editingUser) {
        const updatedUser = await updateUser(editingUser.id, values);
        setUsers((current) =>
          current.map((user) => (user.id === editingUser.id ? { ...user, ...updatedUser, ...values } : user)),
        );
        setEditingUser(null);
        setNotice({ type: 'success', message: 'User updated successfully.' });
        return;
      }

      const createdUser = await createUser(values);
      setUsers((current) => [{ ...createdUser, id: Date.now(), ...values }, ...current]);
      setNotice({ type: 'success', message: 'User created successfully.' });
    } catch (error) {
      setNotice({ type: 'error', message: error instanceof Error ? error.message : 'Unable to save user.' });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(user) {
    const shouldDelete = window.confirm(`Delete ${user.name}?`);

    if (!shouldDelete) {
      return;
    }

    try {
      setDeletingId(user.id);
      setNotice(null);
      await deleteUser(user.id);
      setUsers((current) => current.filter((item) => item.id !== user.id));
      setNotice({ type: 'success', message: 'User deleted successfully.' });
    } catch (error) {
      setNotice({ type: 'error', message: error instanceof Error ? error.message : 'Unable to delete user.' });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="app-shell">
      <section className="page-header">
        <div>
          <p className="eyebrow">Internship Assignment</p>
          <h1>User Management</h1>
          <p className="intro">Create, view, edit, and delete users with JSONPlaceholder API requests.</p>
        </div>
        <button className="secondary-button" type="button" onClick={loadUsers} disabled={isLoading}>
          <RefreshCcw size={18} />
          <span>Refresh</span>
        </button>
      </section>

      <NoticeBanner notice={notice} />

      <section className="content-grid">
        <UserForm
          editingUser={editingUser}
          isSaving={isSaving}
          onSubmit={handleSubmit}
          onCancelEdit={() => setEditingUser(null)}
        />

        <section className="users-panel">
          <div className="panel-topbar">
            <div>
              <h2>Users</h2>
              <p>{filteredUsers.length} records shown</p>
            </div>
            <label className="search-box">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search users"
              />
            </label>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <UserTable users={filteredUsers} deletingId={deletingId} onEdit={setEditingUser} onDelete={handleDelete} />
          )}
        </section>
      </section>
    </main>
  );
}
