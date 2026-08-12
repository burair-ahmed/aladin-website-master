import { FoodMotionMedia } from "./FoodMotionMedia";

type Signature = readonly [name: string, image: string, copy: string];

export function SignatureDishGrid({ signatures }: { signatures: readonly Signature[] }) {
  return (
    <div className="cards" data-testid="signature-dish-grid">
      {signatures.map(([name, image, copy], index) => (
        <article className="card" key={name} data-testid="signature-dish-card" data-home-dish-card>
          <div className="card-image">
            <FoodMotionMedia
              desktopSrc={image}
              alt={`Modern presentation of ${name} at Aladin’s`}
              sizes="(max-width: 980px) 100vw, 33vw"
              motionMode="hover"
              steam={index === 0 ? "hint" : "none"}
            />
          </div>
          <div className="card-body">
            <span className="tag">Aladin’s Signature</span>
            <h3>{name}</h3>
            <p>{copy}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
