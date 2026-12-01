export default function StatsBar({ stats, totalBooks, loading }) {
  if (loading) {
    return (
      <section className="stats-bar">
        <p>Loading stats...</p>
      </section>
    );
  }

  return (
    <section className="stats-bar">
      <div className="stat-card">
        <span>إجمالي Books</span>
        <strong>{totalBooks ?? stats?.totalBooks ?? 0}</strong>
      </div>
      <div className="stat-card">
        <span>إجمالي المؤلفين</span>
        <strong>{stats?.totalAuthors ?? 0}</strong>
      </div>
      <div className="stat-card">
        <span>Average Rating</span>
        <strong>{stats?.averageRating != null ? Number(stats.averageRating).toFixed(1) : '0.0'}</strong>
      </div>
    </section>
  );
}