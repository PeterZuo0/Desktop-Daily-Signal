import { UtilityRail } from '../components/layout/UtilityRail';

export function TodayPage() {
  return (
    <section className="page-shell page-shell--today">
      <div className="page-card">
        <p className="page-eyebrow">Today</p>
        <h1 className="page-title">Morning Signal</h1>
        <p className="page-copy">
          The digest-first dashboard will live here. Phase 1 starts by locking the
          multi-page shell before wiring richer story cards.
        </p>
      </div>
      <UtilityRail />
    </section>
  );
}
