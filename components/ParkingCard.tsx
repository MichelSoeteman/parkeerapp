import { ParkingLocation } from "../types/parking";

interface ParkingCardProps {
  location: ParkingLocation;
}

export default function ParkingCard({ location }: ParkingCardProps) {
  const updatedTime = new Date(location.lastUpdated).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit"
  });

  return (
    <article className="card">
      <header className="card__header">
        <h2>{location.name}</h2>
        <span className="card__badge">{location.type}</span>
      </header>
      <p className="card__meta">Area: {location.area}</p>
      <div className="card__stats">
        <div>
          <p className="card__label">Total spaces</p>
          <p className="card__value">{location.totalSpaces}</p>
        </div>
        <div>
          <p className="card__label">Available now</p>
          <p className="card__value">{location.availableSpaces}</p>
        </div>
      </div>
      <p className="card__updated">Last updated {updatedTime}</p>
    </article>
  );
}
