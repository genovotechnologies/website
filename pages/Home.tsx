import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { usePage } from '../components/Page';
import { Waves } from '../components/ResearchArt';
import { AgentExample, MigrationExample } from '../components/Examples';

export default function Home() {
  usePage(
    'AI agent security and research',
    'Genovo builds Asphallea, an open-source security runtime for AI agents, and conducts research across computing, materials and cognitive neuroscience.',
  );
  return (
    <>
      <section className="hero">
        <img
          src="/spectrum.webp"
          srcSet="/spectrum-small.webp 1400w, /spectrum.webp 3000w"
          sizes="(max-width: 620px) 153vw, 100vw"
          alt=""
          width="3000"
          height="1050"
          fetchPriority="high"
        />
        <div className="hero-copy">
          <h1>Security for AI agents.</h1>
          <p>Asphallea lets you decide which tools an agent can use.</p>
          <div className="actions">
            <Link className="btn primary" to="/products/asphallea">
              Explore Asphallea
            </Link>
            <Link className="inline-link" to="/research">
              Our research <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap showcase">
        <article className="feature">
          <div>
            <h2>Asphallea</h2>
            <p>
              Let an agent read your release notes without giving it permission to edit them. Asphallea checks
              each tool call and records the decision.
            </p>
            <a href="https://www.asphallea.tech/" className="inline-link">
              Visit Asphallea <ChevronRight size={17} />
            </a>
          </div>
          <AgentExample />
        </article>
        <article className="feature">
          <div>
            <h2>COBOL to Go</h2>
            <p>
              We’re exploring a migration tool that would help teams move COBOL programs to Go and check that
              the same inputs still produce the same results.
            </p>
            <Link to="/products/cobol-to-go" className="inline-link">
              See the proposal <ChevronRight size={17} />
            </Link>
          </div>
          <MigrationExample />
        </article>
      </section>
      <section className="research-band">
        <div className="wrap split">
          <div>
            <h2>Genovo Research</h2>
            <p>
              Our lab studies how models process sequences, how materials capture carbon dioxide, and how
              people read.
            </p>
            <Link className="inline-link" to="/research">
              Explore the lab <ChevronRight size={17} />
            </Link>
          </div>
          <Waves />
        </div>
      </section>
    </>
  );
}
