import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

// SPA hosts answer 200 for unknown URLs ("soft 404"); noindex stops Google indexing them.
const NotFound = () => (
  <div className="notfound">
    <Seo title="Page not found | WebTechSolution" description="The page you are looking for does not exist." path="/404" noindex />
    <h1>404</h1>
    <p>We couldn't find that page.</p>
    <Link to="/">Back to home</Link>
  </div>
);

export default NotFound;
