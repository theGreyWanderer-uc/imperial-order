import { IcisBezel, IcisIndicator, IcisPlate } from "@/components/icis";
import { LampLink, WithSidebar } from "./parts";

/** Placeholder for sections that lived outside WordPress (Holonet forum, static archives). */
export function LegacySection({
  name,
  about,
}: {
  name: string;
  about?: string;
}) {
  return (
    <WithSidebar>
      <IcisBezel title="Legacy section" headingLevel={2}>
        <div className="io-legacy">
          <h1>{name}</h1>
          <IcisPlate>
            <IcisIndicator state="offline">Offline</IcisIndicator>
            {about ? <p>{about}</p> : null}
          </IcisPlate>
          <LampLink href="/">Return to the main concourse</LampLink>
        </div>
      </IcisBezel>
    </WithSidebar>
  );
}
