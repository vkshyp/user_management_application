export default function LoadingSpinner() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="spinner" />
      <span>Loading users...</span>
    </div>
  );
}
