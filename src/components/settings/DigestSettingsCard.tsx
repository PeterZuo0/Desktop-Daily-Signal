interface DigestSettingsCardProps {
  digestSize: number;
  onDigestSizeChange: (value: number) => void;
}

export function DigestSettingsCard({
  digestSize,
  onDigestSizeChange,
}: DigestSettingsCardProps) {
  return (
    <section className="settings-card">
      <div className="settings-card__header">
        <p className="page-eyebrow">Digest</p>
        <h2 className="settings-card__title">Daily digest</h2>
      </div>
      <label className="settings-field">
        <span>Daily digest size</span>
        <input
          className="settings-input"
          min={1}
          name="digestSize"
          onChange={(event) => onDigestSizeChange(Number(event.target.value))}
          type="number"
          value={digestSize}
        />
      </label>
    </section>
  );
}
