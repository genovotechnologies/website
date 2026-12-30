import React from 'react';
import { Page } from '../components/Page';

export default function PrivacyPolicy() {
  return (
    <article className="legal">
      <Page title="Privacy Policy" description="How Genovo Technologies handles your personal information.">
        <p className="revision">Effective March 2025</p>
        <section>
          <h2>1. Introduction</h2>
          <p>
            Genovo Technologies ("Company", "we", "us", or "our") respects your privacy and is committed to
            protecting your personal data. This privacy policy informs you how we process data across our web
            applications and platform services.
          </p>
        </section>

        <section>
          <h2>2. Data We Collect</h2>
          <p>We may collect, store, and transfer different types of technical data:</p>
          <ul className="list-disc pl-6">
            <li>
              <strong>Identity Data:</strong> name, handle, organization identifier.
            </li>
            <li>
              <strong>Contact Data:</strong> email address, phone number.
            </li>
            <li>
              <strong>Technical Data:</strong> IP address, browser type, operating system, system performance
              metrics.
            </li>
            <li>
              <strong>Usage Data:</strong> information about platform interaction and dataset verification
              requests.
            </li>
          </ul>
        </section>

        <section>
          <h2>3. Data Security</h2>
          <p>
            We implement zero-trust access controls, hardware-backed encryption, and cryptographic audit
            trails for all stored parameters and telemetry.
          </p>
        </section>

        <a className="inline-link" href="mailto:info@genovotech.com">
          info@genovotech.com
        </a>
      </Page>
    </article>
  );
}
