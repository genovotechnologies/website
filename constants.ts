import type { Product, TeamMember, JobListing } from './types';
import { ArrowRightLeft, Cpu, GitBranch, ShieldCheck, CodeXml, Layers3, CircuitBoard } from 'lucide-react';

export const PRODUCTS: Product[] = [
  {
    id: 'asphallea',
    name: 'Asphallea',
    category: 'AI agent security',
    icon: ShieldCheck,
    description:
      'An open-source runtime that controls which tools AI agents can use and what they can access.',
    longDescription:
      'An agent may need to read a repository to answer a question. Should it also be able to write files or run a command? Asphallea checks each integrated tool call against a policy and records the decision for review.',
    features: [
      'Set permissions for files, commands, and network access.',
      'Connect agents through the Python SDK, MCP, or LangChain.',
      'Trace allowed and blocked actions in an audit log.',
    ],
    githubUrl: 'https://github.com/Asphallea/Asphallea',
    liveUrl: 'https://www.asphallea.tech/',
  },
  {
    id: 'cobol-to-go',
    name: 'COBOL to Go',
    category: 'Legacy modernisation',
    icon: ArrowRightLeft,
    description: 'A proposed migration tool for moving business logic from COBOL to Go.',
    longDescription:
      'We’re exploring a way to move existing COBOL programs to Go without changing the business rules they encode. The first question is how to tell when two programs produce different results. This is a future project and is not available yet.',
    features: [
      'Map the records, calculations, and dependencies in a COBOL program.',
      'Translate a small unit of business logic into Go.',
      'Compare both versions on the same inputs and flag differences for review.',
    ],
  },
  {
    id: 'scos',
    name: 'SCOS',
    category: 'Systems research',
    icon: Cpu,
    description: 'An operating system research project for robotics and autonomous industrial systems.',
    longDescription:
      'The System Control Operating System project explores how a small kernel and a hypervisor could keep time-sensitive work running predictably alongside other tasks. A robot, for example, needs to respond to a sensor even while it processes a new route.',
    features: [
      'Keep time-critical control loops on schedule.',
      'Isolate workloads that share a processor.',
      'Study how interrupt handling affects response time.',
    ],
  },
  {
    id: 'tocinlang',
    name: 'TocinLang',
    category: 'Compiler engineering',
    icon: CodeXml,
    description: 'A systems programming language and compiler that targets LLVM.',
    longDescription:
      'TocinLang explores the path from source code to machine instructions. Its compiler includes a custom lexer and parser that turn a program into a structure the compiler can analyse.',
    features: [
      'Tokenise source code.',
      'Parse expressions and statements.',
      'Generate LLVM intermediate representation.',
    ],
  },
  {
    id: 'epoch',
    name: 'EPOCH VCS',
    category: 'Developer tools',
    icon: GitBranch,
    description: 'A distributed version control project for tracking changes to code and large files.',
    longDescription:
      'EPOCH explores how to store the history of a repository efficiently. It represents revisions as a graph, so different versions can share content that has stayed the same.',
    features: [
      'Track revisions in a Merkle graph.',
      'Identify changes between file versions.',
      'Store differences using delta compression.',
    ],
  },
  {
    id: 'tosinos',
    name: 'TosinOS',
    category: 'Kernel development',
    icon: CircuitBoard,
    description: 'An experimental x86 operating system kernel written in C and assembly.',
    longDescription:
      'TosinOS explores what happens between a computer starting up and its first processes running. The project brings memory management, scheduling, and hardware interaction together in a small kernel.',
    features: [
      'Boot into 32-bit protected mode.',
      'Allocate memory to running processes.',
      'Schedule work and handle hardware interrupts.',
    ],
  },
  {
    id: 'synthos',
    name: 'Synthos',
    category: 'AI infrastructure',
    icon: Layers3,
    description: 'A validation platform that helps AI teams spot problems in training data before a run.',
    longDescription:
      'A synthetic dataset can look convincing while missing rare examples or repeating the same patterns. Synthos helps teams examine those risks before they commit compute to a training run.',
    features: [
      'Review the distribution of examples in a dataset.',
      'Identify shifts in data quality across batches.',
      'Use validation reports to decide what to revise before training.',
    ],
  },
];

export const LEADERSHIP: TeamMember[] = [
  {
    name: 'Oluwatosin Abioye Afolabi',
    role: 'Founder & CEO',
    bio: 'Leads company strategy and research into machine learning, compilers, and operating systems.',
    linkedin: 'https://www.linkedin.com/in/tafolabi009',
  },
  {
    name: 'Ifeoluwa Adegbite',
    role: 'Co-Founder & CTO',
    bio: 'Leads engineering and cybersecurity, with a focus on the architecture of Genovo’s infrastructure.',
    linkedin: 'https://www.linkedin.com/in/adegbite06',
  },
];

export const ARTICLES = [
  {
    id: 'architecture-selector',
    category: 'Engineering',
    title: 'Choosing a processor for a control loop',
    excerpt: 'Why a robot’s busiest millisecond can tell you more than an average benchmark.',
    content: [
      'Imagine a small robot that reads a distance sensor and adjusts its motor speed. The control loop has to finish before the next sample arrives. Most of the time the processor has plenty of spare capacity. Then a camera frame arrives just as the sensor triggers an interrupt.',
      'To compare two processors, try that collision on both. Measure the time from the sensor signal to the motor update while the camera and storage are busy. Keep the slowest observations alongside the median.',
      'A faster average can hide a longer delay when two devices need the same memory bus. For a controller, that delay may decide which processor fits. It also tells the operating system designer which tasks need isolation.',
    ],
    related: 'scos',
  },
  {
    id: 'decentralized-systems',
    category: 'Engineering',
    title: 'What happens when two developers work offline?',
    excerpt: 'A look at how distributed version control keeps two different histories intact.',
    content: [
      'Two developers start from the same revision. One changes a parser on a train. The other updates an error message in the same file. Both can save a complete local revision before either reconnects.',
      'A distributed version control system records which earlier revision each change builds on. When the developers sync, the two new revisions point back to the same parent. The system can find their common starting point without relying on either laptop’s clock.',
      'A merge compares each version with that starting point. Independent edits can often be combined automatically. If the two developers changed the same expression, the history still preserves both versions while the team decides what the code should do.',
    ],
    related: 'epoch',
  },
  {
    id: 'network-operations',
    category: 'Engineering',
    title: 'Where did the request spend its time?',
    excerpt: 'A practical way to separate network latency from time spent waiting for a worker.',
    content: [
      'A team uploads a dataset, then waits several seconds for a validation job to start. A single timer in the browser tells the team how long it waited. It gives the engineer very little information about the cause.',
      'Start with three intervals. Measure the upload in the client, record the time from the server receiving the request to queueing the job, and measure the delay before a worker picks it up. Use one request identifier to connect those measurements.',
      'Compare the slowest requests with ordinary ones of a similar size. If upload time stays steady while queue time climbs, look at worker availability first. A shorter network path would leave that queue untouched.',
    ],
    related: 'synthos',
  },
  {
    id: 'sustainable-solutions',
    category: 'Research',
    title: 'Counting the cost of a repeated training run',
    excerpt: 'How to weigh the compute used by a validation step against the work it might save.',
    content: [
      'Suppose a team finds duplicate examples halfway through a training run and starts over. An earlier data check might have caught the problem. The check itself also consumes compute.',
      'Record the accelerator time used before the restart and the resources needed to check the dataset. Repeat that accounting for successful runs, where the team still pays for validation.',
      'The useful comparison is the total cost across runs that produce a usable model. To make a claim about energy, measure power over time as well. An hour on two different machines can represent very different energy use.',
    ],
    related: 'synthos',
  },
  {
    id: 'foundation-reference',
    category: 'Product',
    title: 'Defining what an AI agent can do',
    excerpt: 'Turn a task description into concrete permissions for an agent’s tools.',
    content: [
      'Consider an agent that summarises a project’s release notes. Its task sounds narrow, yet a general file tool might expose every file the application can read.',
      'Start with the actions the summary requires. The agent reads one directory of release notes and returns text. It has no reason to edit the source files or start a shell. A policy can express those limits at the point where the agent requests a tool.',
      'Test the allowed path and the boundary together. Check that a release note can be read, that a write is refused, and that the audit record explains both decisions. That is the kind of workflow Asphallea supports.',
    ],
    related: 'asphallea',
  },
  {
    id: 'economic-engine',
    category: 'Research',
    title: 'Building systems software',
    excerpt: 'What a small kernel project can teach a team about the software it ships.',
    content: [
      'Writing a scheduler makes an everyday question concrete. When several tasks are ready, which one gets the processor next? The answer changes how quickly an application responds when the machine is busy.',
      'A small operating system gives an engineering team a place to change that decision and observe the consequences. The same experiment is difficult to isolate inside a large production service.',
      'At Genovo, projects like TosinOS give us a way to study those decisions from the boot process onward. The questions travel well. A team debugging a slow service also needs to understand which work was waiting, what ran first, and why.',
    ],
    related: 'tosinos',
  },
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'security-engineer',
    title: 'Security Engineer',
    department: 'Platform Security',
    location: 'Remote',
    type: 'Full-time',
    tags: ['SECURITY', 'GO'],
    description: "Protect Genovo's infrastructure and products from evolving security threats.",
    requirements: [
      '3+ years of experience in application or infrastructure security',
      'Experience with penetration testing and vulnerability assessment',
      'Knowledge of secure coding practices',
      'Familiarity with compliance frameworks (SOC2, ISO 27001)',
      'Strong analytical and problem-solving skills',
    ],
  },
];

// Social Media Links
export const SOCIAL_LINKS = {
  twitter: 'https://x.com/Genovo_tech',
  linkedin: 'https://www.linkedin.com/company/genovo-technologies',
  github: 'https://github.com/genovotechnologies',
};
