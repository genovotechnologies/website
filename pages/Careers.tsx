import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Page } from '../components/Page';
import { JOB_LISTINGS } from '../constants';

export default function Careers() {
  return (
    <Page title="Open roles" description="Current opportunities at Genovo Technologies in platform security.">
      <div className="roles">
        {JOB_LISTINGS.map((job) => (
          <Link key={job.id} to={'/careers/' + job.id}>
            <h2>{job.title}</h2>
            <span>
              {job.department} · {job.type} · {job.location}
            </span>
            <ArrowUpRight size={20} />
          </Link>
        ))}
      </div>
      <Link className="inline-link" to="/team">
        Meet the team <ArrowUpRight size={17} />
      </Link>
    </Page>
  );
}
