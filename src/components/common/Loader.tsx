
import './Loader.css';

interface LoaderProps {
  message?: string;
}

function Loader({ message = 'Loading dashboard...' }: LoaderProps) {
  return (
    <div className="loader-container">
      <div className="loader-spinner" />
      <p>{message}</p>
    </div>
  );
}

export default Loader;
