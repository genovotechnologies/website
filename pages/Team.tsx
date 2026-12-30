import React from 'react';
import { ArrowRight, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LEADERSHIP } from '../constants';
import { Page } from '../components/Page';

function Founders() {
  return (
    <div className="cards pair">
      {LEADERSHIP.map((person) => (
        <div key={person.name} className="person">
          <h2>
            {person.name}{' '}
            <a href={person.linkedin} aria-label={person.name + ' on LinkedIn'}>
              <Linkedin size={19} />
            </a>
          </h2>
          <span>{person.role}</span>
          <p>{person.bio}</p>
        </div>
      ))}
    </div>
  );
}

export default function Team() {
  return (
    <Page title="Our team" description="The people behind Genovo’s research, products, and engineering.">
      <Founders />
      <dl className="people">
        <div>
          <dt>Engineering and security</dt>
          <dd>Our engineers build Asphallea and the tools developers use to manage agent permissions.</dd>
        </div>
        <div>
          <dt>Research</dt>
          <dd>
            Our researchers study computing, materials chemistry, and human cognition.{' '}
            <Link to="/research">Visit the lab</Link>
          </dd>
        </div>
        <div>
          <dt>Product, design and communications</dt>
          <dd>
            Our designers and product team work with developers to improve Asphallea. Our communications team
            shares their work with the developer community.
          </dd>
        </div>
      </dl>
      <Link className="inline-link" to="/careers">
        Careers at Genovo <ArrowRight size={17} />
      </Link>
    </Page>
  );
}
