import type { ComponentType } from "react";
import { PolicySection } from "@/components/policy-document";

export function NutStackWorkshopSortTerms() {
  return (
    <>
      <section className="space-y-3">
        <p>
          These Terms of Service govern your use of Nut Stack Workshop Sort.
          By installing or using the app, you agree to these terms.
        </p>
      </section>

      <PolicySection title="Use of the app">
        <p>
          Nut Stack Workshop Sort is a casual puzzle game for personal,
          non-commercial use. You may use the app only as permitted by
          applicable law and these terms.
        </p>
        <p>
          You are responsible for maintaining your device and for any activity
          performed through your use of the app.
        </p>
      </PolicySection>

      <PolicySection title="License">
        <p>
          We grant you a limited, non-exclusive, non-transferable,
          revocable license to install and use the app on a device that you
          own or control, subject to these terms.
        </p>
        <p>
          You may not copy, modify, reverse engineer, distribute, sell, lease,
          or create derivative works from the app except where law expressly
          permits it.
        </p>
      </PolicySection>

      <PolicySection title="Game progress">
        <p>
          Game progress and settings are stored locally on your device. You are
          responsible for maintaining a backup of your device. We may not be
          able to restore progress if the app is removed, the device data is
          cleared, or the device is replaced.
        </p>
      </PolicySection>

      <PolicySection title="Availability and updates">
        <p>
          We may update, change, suspend, or discontinue features or the app at
          any time. Updates may be required to continue using the app.
        </p>
        <p>
          The app is designed to work offline, but access to app listings,
          updates, and support depends on your device and the app store.
        </p>
      </PolicySection>

      <PolicySection title="Intellectual property">
        <p>
          The app, its code, artwork, game design, text, and other content are
          owned by the developer or its licensors and are protected by
          applicable intellectual property laws.
        </p>
      </PolicySection>

      <PolicySection title="Disclaimer">
        <p>
          The app is provided on an as-is and as-available basis without
          warranties of any kind. We do not guarantee that the app will be
          uninterrupted, error-free, secure, or suitable for every device.
        </p>
      </PolicySection>

      <PolicySection title="Limitation of liability">
        <p>
          To the maximum extent permitted by law, we will not be liable for
          any indirect, incidental, special, consequential, or punitive
          damages, or for loss of data or game progress arising from your use
          of or inability to use the app.
        </p>
      </PolicySection>

      <PolicySection title="Termination">
        <p>
          These terms remain in effect until terminated. You may terminate
          them by stopping use of and removing the app. We may suspend or
          terminate access if you violate these terms or where required by
          law.
        </p>
      </PolicySection>

      <PolicySection title="Changes to these terms">
        <p>
          We may revise these terms from time to time. The updated terms will
          be posted on this page with a new effective date. Continued use of
          the app after changes take effect means you accept the revised terms.
        </p>
      </PolicySection>

      <PolicySection title="Contact">
        <p>
          Questions about these terms can be sent through the contact published
          for Nut Stack Workshop Sort on its app listing.
        </p>
      </PolicySection>
    </>
  );
}

export const terms: Record<string, ComponentType> = {
  nutstackworkshopsort: NutStackWorkshopSortTerms,
};
