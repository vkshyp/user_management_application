import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, Globe, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { getUser } from '../api/users';
import LoadingSpinner from '../components/LoadingSpinner';
import NoticeBanner from '../components/NoticeBanner';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [notice, setNotice] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      if (!id) {
        setNotice({ type: 'error', message: 'User id is missing.' });
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        const data = await getUser(id);
        setUser(data);
      } catch (error) {
        setNotice({ type: 'error', message: error instanceof Error ? error.message : 'Unable to load user details.' });
      } finally {
        setIsLoading(false);
      }
    }

    loadUser();
  }, [id]);

  return (
    <main className="app-shell detail-shell">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} />
        <span>Back to users</span>
      </Link>

      <NoticeBanner notice={notice} />

      {isLoading && <LoadingSpinner />}

      {!isLoading && user && (
        <section className="detail-layout">
          <div className="profile-summary">
            <div className="avatar" aria-hidden="true">
              {user.name.charAt(0)}
            </div>
            <h1>{user.name}</h1>
            <p>@{user.username}</p>
          </div>

          <div className="detail-list">
            <DetailItem icon={<Mail size={20} />} label="Email" value={user.email} />
            <DetailItem icon={<Phone size={20} />} label="Phone" value={user.phone} />
            <DetailItem icon={<Globe size={20} />} label="Website" value={user.website || 'Not available'} />
            <DetailItem icon={<Building2 size={20} />} label="Company" value={user.company?.name || 'Not available'} />
            <DetailItem
              icon={<MapPin size={20} />}
              label="Address"
              value={
                user.address
                  ? `${user.address.suite}, ${user.address.street}, ${user.address.city} - ${user.address.zipcode}`
                  : 'Not available'
              }
            />
            <DetailItem icon={<UserRound size={20} />} label="User ID" value={String(user.id)} />
          </div>
        </section>
      )}
    </main>
  );
}

function DetailItem({ icon, label, value }) {
  return (
    <div className="detail-item">
      <span className="detail-icon">{icon}</span>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
