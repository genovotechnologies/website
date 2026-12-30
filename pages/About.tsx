import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Page } from '../components/Page';

export default function About() {
  return (
    <Page
      title="About Genovo"
      description="Genovo Technologies is a systems engineering and applied research company founded in 2025."
    >
      <div className="story">
        <p>
          Oluwatosin Afolabi and Ifeoluwa Adegbite founded Genovo Technologies in 2025. We build systems
          software and AI infrastructure, from compilers and operating systems to tools that help engineers
          check training data.
        </p>
        <p>
          Our research lab studies computing, materials and human cognition. We use computational models to
          investigate questions such as how porous materials capture carbon dioxide and why readers return
          to earlier words in a sentence.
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
