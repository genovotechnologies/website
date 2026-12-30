import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Page } from '../components/Page';
import { Framework, Signals, Waves } from '../components/ResearchArt';
import { companyPath } from '../site';

const areas = [
  {
    id: 'computing',
    title: 'Computational research',
    art: Waves,
    studies: [
      {
        title: 'Temporal Eigenstate Networks',
        text: 'How can a model follow a long sequence without comparing every pair of tokens? Our manuscript explores representing the past as a collection of waves. Each wave tracks patterns on a different timescale.',
        paper: 'https://openreview.net/pdf?id=4UOT8uERaT',
      },
      {
        title: 'Thermodynamic Manifold Alignment',
        text: 'We’re studying how a model can combine familiar concepts to solve an unfamiliar problem. One approach represents concepts as geometric surfaces and searches for the arrangement that minimises an energy function.',
      },
      {
        title: 'Resonance Neural Networks',
        text: 'This work asks whether a network can store patterns in overlapping waves and retrieve a particular pattern by tuning in to its frequency.',
      },
    ],
  },
  {
    id: 'materials',
    title: 'Chemistry and materials engineering',
    art: Framework,
    studies: [
      {
        title: 'Carbon capture in porous materials',
        text: 'A material that captures carbon dioxide also needs to release it before the next cycle. We use molecular simulations to study how CO₂ binds inside the pores of Mg-MOF-74, a magnesium-based metal–organic framework.',
      },
      {
        title: 'Regenerating a carbon filter',
        text: 'Can an electric field release captured CO₂ directly, or does the process depend on heating? Our calculations point toward heating. Laboratory tests are still needed to measure how much gas the material releases and how well it holds up over repeated cycles.',
      },
    ],
  },
  {
    id: 'ccn',
    title: 'Computational cognitive neuroscience',
    art: Signals,
    studies: [
      {
        title: 'When do readers go back a word?',
        text: 'A reader’s eyes can move left and still land on the same word. Our study compared screen coordinates with word order across three public reading datasets. It found that a simple leftward movement rule often counted a second look at the same word as a return to an earlier one.',
      },
      {
        title: 'Memory and interpretation during reading',
        text: 'Do readers look back because they forgot a word or because they are reconsidering its meaning? We’re exploring whether combining eye tracking with EEG recordings can help distinguish those explanations. This remains an open question.',
      },
      {
        title: 'Vox BCI',
        text: 'Our experimental brain–computer interface uses a control signal to move through a set of phrases, confirm a choice, and speak it aloud. Synthetic signals let us test the software. They cannot establish how accurately a person can operate it.',
      },
    ],
  },
];

export default function Research() {
  return (
    <Page
      title="Genovo Research"
      description="Explore Genovo’s work in computing, chemistry and materials engineering, and computational cognitive neuroscience."
    >
      <div className="lab" id="research">
        {areas.map(({ id, title, art: Art, studies }) => (
          <section className="lab-area" id={id} key={id}>
            <div className="lab-figure">
              <Art />
            </div>
            <div>
              <h2>{title}</h2>
              {studies.map((study) => (
                <details key={study.title}>
                  <summary>
                    {study.title}
                    <Plus size={19} aria-hidden="true" />
                  </summary>
                  <p>{study.text}</p>
                  {study.paper && (
                    <a className="inline-link" href={study.paper}>
                      Read on OpenReview <ArrowUpRight size={16} />
                    </a>
                  )}
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Link to={companyPath('/contact')} className="inline-link">
        Discuss a collaboration <ArrowUpRight size={17} />
      </Link>
    </Page>
  );
}
