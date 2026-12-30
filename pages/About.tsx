import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Page } from '../components/Page';

export default function About() {
  return (
    <Page
      title="About Genovo"
      description="Genovo Technologies develops AI infrastructure, security tools, and systems software."
    >
      <div className="story">
        <p>
          Oluwatosin Afolabi and Ifeoluwa Adegbite founded Genovo Technologies in 2025 to help developers
          build and run AI systems.
        </p>
        <p>
          Today our focus is Asphallea, an open-source runtime that lets developers control what AI agents can
          do. Our research lab also studies computing, chemistry and materials engineering, and cognitive
          neuroscience.
        </p>
      </div>
      <div className="actions">
        <Link className="inline-link" to="/team">
          Meet the team <ChevronRight size={17} />
        </Link>
        <Link className="inline-link" to="/research">
          Explore the lab <ChevronRight size={17} />
        </Link>
      </div>
    </Page>
  );
}
