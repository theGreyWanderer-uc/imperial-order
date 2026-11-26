import { IcisBezel, IcisIndicator, IcisPlate } from "@/components/icis";
import { LampLink } from "@/components/site/parts";

export default function NotFound() {
  return (
    <main id="io-main" className="io-main">
      <IcisBezel title="Signal lost" headingLevel={2}>
        <div className="io-legacy">
          <h1>No transmission at this address</h1>
          <IcisPlate>
            <IcisIndicator state="offline">Not found</IcisIndicator>
          </IcisPlate>
          <LampLink href="/">Return to the main concourse</LampLink>
        </div>
      </IcisBezel>
    </main>
  );
}
