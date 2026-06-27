import { CheckCircle2, TriangleAlert } from 'lucide-react';

export default function NoticeBanner({ notice }) {
  if (!notice) {
    return null;
  }

  const Icon = notice.type === 'success' ? CheckCircle2 : TriangleAlert;

  return (
    <div className={`notice ${notice.type}`} role="alert">
      <Icon size={18} aria-hidden="true" />
      <span>{notice.message}</span>
    </div>
  );
}
