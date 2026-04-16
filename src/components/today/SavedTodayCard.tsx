interface SavedTodayCardProps {
  savedTodayCount: number;
}

export function SavedTodayCard({ savedTodayCount }: SavedTodayCardProps) {
  return (
    <section className="utility-rail__card utility-rail__card--compact">
      <p className="utility-rail__eyebrow">Library</p>
      <h2 className="utility-rail__title utility-rail__title--compact">
        Saved today
      </h2>
      <p className="utility-rail__saved-count">
        {savedTodayCount} articles saved today
      </p>
    </section>
  );
}
