import './ErrorMessage.css';

function ErrorMessage({ message = 'Une erreur est survenue.', onRetry }) {
  return (
    <div className="error-message" role="alert">
      <p>{message}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Réessayer
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
