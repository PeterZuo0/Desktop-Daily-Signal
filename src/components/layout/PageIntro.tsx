interface PageIntroProps {
  eyebrow: string;
  title: string;
  copy: string;
}

export function PageIntro({ eyebrow, title, copy }: PageIntroProps) {
  return (
    <div className="page-intro">
      <p className="page-eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="page-copy">{copy}</p>
    </div>
  );
}
