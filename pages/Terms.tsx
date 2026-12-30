import React from 'react';
import { Page } from '../components/Page';

export default function Terms() {
  return (
    <article className="legal">
      <Page
        title="Terms of Service"
        description="Terms for using the Genovo Technologies website and services."
      >
        <p className="revision">Version 2.1.0 · Updated March 2025</p>
        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using the website and platforms of Genovo Technologies ("Company", "we", "us", or
            "our"), you accept and agree to be bound by the terms and provisions of this agreement.
          </p>
        </section>

        <section>
          <h2>2. Intellectual Property</h2>
          <p>
            All proprietary systems, designs, source code, logos, and underlying infrastructure remain the
            exclusive property of Genovo Technologies.
          </p>
          <p>
            <strong>Synthos</strong>, <strong>Taskr</strong>, <strong>SCOS</strong>, and{' '}
            <strong>Genovo</strong> are registered trademarks of Genovo Technologies.
          </p>
        </section>

        <section>
          <h2>3. Use of Services</h2>
          <p>
            You agree to use our systems (Synthos, Taskr, SCOS, etc.) strictly for legitimate engineering and
            validation workflows. Reverse engineering or malicious exploitation of API endpoints is
            prohibited.
          </p>
        </section>

        <section>
          <h2>4. Limitation of Liability</h2>
          <p>
            Services are provided "AS IS". Under no circumstances shall Genovo Technologies be liable for
            indirect, incidental, or consequential damages arising from execution on external runtime
            environments.
          </p>
        </section>

        <a className="inline-link" href="mailto:info@genovotech.com">
          info@genovotech.com
        </a>
      </Page>
    </article>
  );
}
