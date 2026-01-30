import { useMemo, useState } from "react";
import ParkingCard from "../components/ParkingCard";
import parkingData from "../data/parking.json";
import { ParkingLocation } from "../types/parking";

const DEFAULT_AREA = "Amsterdam West";

function getUniqueAreas(locations: ParkingLocation[]) {
  return Array.from(new Set(locations.map((location) => location.area)));
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export default function Home() {
  const [locations, setLocations] = useState<ParkingLocation[]>(parkingData);
  const [selectedArea, setSelectedArea] = useState(DEFAULT_AREA);

  const areas = useMemo(() => getUniqueAreas(locations), [locations]);

  const visibleLocations = locations.filter((location) =>
    selectedArea ? location.area === selectedArea : true
  );

  const handleRefresh = () => {
    setLocations((current) =>
      current.map((location) => {
        const change = Math.floor(Math.random() * 21) - 10;
        const updatedAvailable = clamp(
          location.availableSpaces + change,
          0,
          location.totalSpaces
        );

        return {
          ...location,
          availableSpaces: updatedAvailable,
          lastUpdated: new Date().toISOString()
        };
      })
    );
  };

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow">Parking Availability</p>
          <h1>Amsterdam parking availability</h1>
          <p className="subtitle">
            Mock data only. Refresh to simulate new availability updates.
          </p>
        </div>
        <div className="controls">
          <label className="control">
            Area
            <select
              value={selectedArea}
              onChange={(event) => setSelectedArea(event.target.value)}
            >
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="button" onClick={handleRefresh}>
            Refresh
          </button>
        </div>
      </section>

      <section className="grid">
        {visibleLocations.map((location) => (
          <ParkingCard key={location.id} location={location} />
        ))}
      </section>
    </main>
  );
}
