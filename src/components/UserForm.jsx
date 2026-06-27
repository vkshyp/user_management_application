import { useEffect, useState } from 'react';
import { Save, UserPlus, X } from 'lucide-react';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
};

export default function UserForm({ editingUser, isSaving, onSubmit, onCancelEdit }) {
  const [values, setValues] = useState(emptyForm);

  // Keep the form in sync when the user chooses a record to edit.
  useEffect(() => {
    if (editingUser) {
      setValues({
        name: editingUser.name,
        email: editingUser.email,
        phone: editingUser.phone,
      });
      return;
    }

    setValues(emptyForm);
  }, [editingUser]);

  async function handleSubmit(event) {
    event.preventDefault();
    await onSubmit(values);

    if (!editingUser) {
      setValues(emptyForm);
    }
  }

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <h2>{editingUser ? 'Edit User' : 'Create User'}</h2>
        {editingUser && (
          <button className="icon-button subtle" type="button" onClick={onCancelEdit} aria-label="Cancel edit">
            <X size={18} />
          </button>
        )}
      </div>

      <label>
        <span>Name</span>
        <input
          required
          type="text"
          value={values.name}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          placeholder="Enter full name"
        />
      </label>

      <label>
        <span>Email</span>
        <input
          required
          type="email"
          value={values.email}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          placeholder="name@example.com"
        />
      </label>

      <label>
        <span>Phone</span>
        <input
          required
          type="tel"
          value={values.phone}
          onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
          placeholder="Phone number"
        />
      </label>

      <button className="primary-button" type="submit" disabled={isSaving}>
        {editingUser ? <Save size={18} /> : <UserPlus size={18} />}
        <span>{isSaving ? 'Saving...' : editingUser ? 'Update User' : 'Create User'}</span>
      </button>
    </form>
  );
}
