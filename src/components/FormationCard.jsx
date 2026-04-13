import { Link } from "react-router-dom";

export default function FormationCard({ title, description, image, alt, ctaTo = "/contact" }) {
  return (
    <div className="card h-100 border-0 shadow-sm card-formation reveal">
      <img src={image} className="card-img-top" alt={alt} loading="lazy" />
      <div className="card-body d-flex flex-column">
        <h3 className="card-title h5 fw-semibold">{title}</h3>
        <p className="card-text text-muted flex-grow-1">{description}</p>
        <Link to={ctaTo} className="btn btn-drive mt-auto align-self-start">
          En savoir plus
        </Link>
      </div>
    </div>
  );
}
