interface SaveFeedbackProps {
  message: string;
}

export function SaveFeedback({ message }: SaveFeedbackProps) {
  return (
    <div aria-live="polite" className="save-feedback" role="status">
      {message}
    </div>
  );
}
