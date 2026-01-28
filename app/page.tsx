'use client';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

interface TeamMember {
  name: string;
  imagePlaceholder: string;
}

interface CompetitorProduct {
  name: string;
  imagePlaceholder: string;
}

interface Stakeholder {
  type: 'Primary' | 'Secondary';
  name: string;
  order: string;
}

interface FocusArea {
  title: string;
  icon: string;
}

interface TimelinePhase {
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'upcoming';
}

interface Challenge {
  title: string;
  icon: string;
}

interface NextStep {
  title: string;
  icon: string;
}

const teamMembers: TeamMember[] = [
  { name: 'Saee Pangarkar', imagePlaceholder: '/saee-pangarkar.jpg' },
  { name: 'Aditi Rao', imagePlaceholder: '/aditi-rao.jpeg' },
  { name: 'Anthony De Luz', imagePlaceholder: '/anthony-deluz.png' },
  { name: 'Brianna Botello', imagePlaceholder: '/brianna-botello.png' },
];

const stakeholders: Stakeholder[] = [
  { type: 'Primary', name: 'Glaucoma Patients', order: '01' },
  { type: 'Primary', name: 'Ophthalmologists', order: '02' },
  { type: 'Secondary', name: 'Family & Friends', order: '03' },
  { type: 'Secondary', name: 'Medical Facilities & Companies', order: '04' },
];

const competitors: CompetitorProduct[] = [
  { name: 'Keeler Tonocare Portable NCT', imagePlaceholder: '/keeler.jpeg' },
  { name: 'SENSIMED Triggerfish', imagePlaceholder: '/sensimed.jpeg' },
  { name: 'iCARE Home Rebound Tonometer', imagePlaceholder: '/icare.jpeg' },
];

const focusAreas: FocusArea[] = [
  { title: 'Intraocular Pressure (IOP)', icon: 'fa-gauge-high' },
  { title: 'Optic Nerve Damage', icon: 'fa-eye' },
  { title: 'Intraocular Blood Flow', icon: 'fa-heart-pulse' },
];

const timeline: TimelinePhase[] = [
  {
    title: 'Define Unmet Need & Problem Statement',
    description: 'Identified key challenges in glaucoma monitoring',
    status: 'completed',
  },
  {
    title: 'Stakeholder & Market Analysis',
    description: 'Analyzed primary and secondary stakeholders',
    status: 'completed',
  },
  {
    title: 'Needs Metrics & Benchmarking Framework',
    description: 'Established measurement criteria and benchmarks',
    status: 'completed',
  },
  {
    title: 'Key Design Criteria & Tradeoffs',
    description: 'Defined design parameters and constraints',
    status: 'in-progress',
  },
  {
    title: 'Draft Early Concept Sketches',
    description: 'Preliminary design concepts and iterations',
    status: 'in-progress',
  },
  {
    title: 'Clinical Mentor & Stakeholder Feedback',
    description: 'Gathering expert and user input',
    status: 'in-progress',
  },
  {
    title: 'Preliminary Modeling',
    description: 'Pressure sensing technical models, tissue property models',
    status: 'upcoming',
  },
  {
    title: 'Prototype Refinement & Feasibility Testing',
    description: 'Iterative prototype development and testing',
    status: 'upcoming',
  },
  {
    title: 'Validation Planning & User Testing Preparation',
    description: 'Preparing for clinical validation',
    status: 'upcoming',
  },
];

const challenges: Challenge[] = [
  {
    title: 'Narrowing down a specific, simplistic design elements for technical modeling',
    icon: 'fa-compass-drafting',
  },
  {
    title: 'Simulating intraocular environment for benchtop testing and evaluation',
    icon: 'fa-flask',
  },
  {
    title: 'Finding noninvasive methods for nocturnal IOP measurements',
    icon: 'fa-moon',
  },
];

const nextSteps: NextStep[] = [
  {
    title: 'Exploring integrated designs & technical models for simplicity + nocturnal measurements',
    icon: 'fa-lightbulb',
  },
  {
    title: 'Exploring appropriate biomaterials/tissue environments for prototyping preparation',
    icon: 'fa-microscope',
  },
  {
    title: 'Literature review non-invasive, non-contact alternatives for IOP monitoring',
    icon: 'fa-book-medical',
  },
];

export default function EyeDeaLabs() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);

      const sections = ['hero', 'team', 'problem', 'stakeholders', 'competitors', 'mission', 'focus', 'progress', 'challenges'];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors duration-300">
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div
          className="h-full bg-gradient-to-r from-teal-600 to-teal-500 transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-200 z-40 mt-1">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-auto rounded-lg flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>

              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent">Eye-Dea Labs</h1>
            </div>
            <div className="flex items-center space-x-8">
              <div className="hidden md:flex space-x-8">
                {['Team', 'Problem', 'Stakeholders', 'Progress', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className={`text-sm font-medium transition-colors hover:text-teal-600 ${activeSection === item.toLowerCase()
                      ? 'text-teal-600'
                      : 'text-gray-600'
                      }`}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-white to-cyan-50"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative mb-40 mt-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center justify-center w-60 h-auto rounded-2xl mb-8 animate-float">
              <Image
                  src="/logo.png"
                  alt="Logo"
                  width={140}
                  height={140}
                  className="object-contain"
                />
            </div>
            <h1 className="text-7xl font-bold mb-6 tracking-tight bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
              Eye-Dea Labs
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-2xl mx-auto">
              Innovating glaucoma monitoring through non-invasive diagnostic technology
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#team"
                className="group px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-500 text-white rounded-xl font-medium hover:shadow-xl hover:shadow-teal-500/50 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center">
                  Meet the Team
                  <i className="fas fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </span>
              </a>
              <a
                href="#problem"
                className="px-8 py-4 border-2 border-teal-600 text-teal-600 rounded-xl font-medium hover:bg-teal-50 transition-all duration-300 hover:scale-105"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="team" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Meet the Team</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className="group text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-gray-100 to-gray-200 aspect-square shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                  <Image
                    src={`${member.imagePlaceholder}`}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-600/0 to-cyan-600/0 group-hover:from-teal-600/20 group-hover:to-cyan-600/20 transition-all duration-500"></div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="problem" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Problem Selection Statement</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 rounded-2xl bg-white backdrop-blur-sm border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
                  <i className="fas fa-exclamation-triangle text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">What is Glaucoma?</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Optic nerve degeneration disease and leading cause of blindness in the entire world
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4 p-6 rounded-2xl bg-white backdrop-blur-sm border border-gray-200 hover:shadow-xl transition-all duration-300 hover:scale-105">
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <i className="fas fa-chart-line text-white text-xl"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900">The Hidden Epidemic</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Half of the people who have glaucoma don&apos;t realize they have it
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-200 backdrop-blur-sm">
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-teal-600 mb-3 flex items-center">
                    <i className="fas fa-stethoscope mr-3"></i>Cause
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Imbalance of fluid flow in the eye
                  </p>
                </div>
                <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
                <div>
                  <h4 className="text-lg font-bold text-orange-600 mb-3 flex items-center">
                    <i className="fas fa-arrow-right mr-3"></i>Result
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Elevated intraocular eye pressure (IOP) that damages the optic nerve
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="stakeholders" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Our Stakeholders</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stakeholders.map((stakeholder, index) => (
              <div
                key={stakeholder.order}
                className="relative group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-6 hover:border-teal-500 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/20 hover:scale-105 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-5xl font-bold bg-black bg-clip-text text-transparent">
                      {stakeholder.order}
                    </span>
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold ${stakeholder.type === 'Primary'
                        ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/30'
                        : 'bg-gray-100 text-gray-700'
                        }`}
                    >
                      {stakeholder.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">{stakeholder.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="competitors" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Competitive Benchmarking</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {competitors.map((competitor, index) => (
              <div
                key={competitor.name}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-200"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  <Image
                    src={competitor.imagePlaceholder}
                    alt={competitor.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-center leading-tight">
                    {competitor.name}
                  </h3>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      <section id="mission" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-teal-500 to-cyan-600"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-8 shadow-2xl">
            <i className="fas fa-bullseye text-white text-4xl"></i>
          </div>
          <h2 className="text-5xl font-bold mb-8 leading-tight text-white drop-shadow-lg">Our Mission</h2>
          <p className="text-2xl leading-relaxed text-white/95 font-light drop-shadow">
            Glaucoma diagnostic tools need to enable less invasive, more-frequent monitoring of disease progression.
          </p>
        </div>
      </section>


      <section id="focus" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Key Design Decisions</h2>
            <p className="text-xl text-gray-600 mb-6">Main Focus Areas</p>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {focusAreas.map((area, index) => (
              <div
                key={area.title}
                className="group relative bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-3xl p-8 hover:border-transparent hover:shadow-2xl hover:shadow-teal-500/20 transition-all duration-500 hover:scale-105 overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/0 to-cyan-500/0 group-hover:from-teal-500/10 group-hover:to-cyan-500/10 transition-all duration-500"></div>
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-teal-500/40">
                    <i className={`fas ${area.icon} text-white text-3xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{area.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="progress" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Progress & Next Steps
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-500 via-cyan-500 to-gray-300 rounded-full"></div>

              {timeline.map((phase) => (
                <div key={phase.title} className="relative pl-20 pb-12 last:pb-0">
                  <div
                    className={`absolute left-5 w-7 h-7 rounded-full border-4 border-white shadow-lg ${phase.status === 'completed'
                      ? 'bg-gradient-to-br from-teal-500 to-teal-600 shadow-teal-500/50'
                      : phase.status === 'in-progress'
                        ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-orange-500/50 animate-pulse'
                        : 'bg-gray-300'
                      }`}
                  ></div>

                  <div
                    className={`bg-white rounded-2xl p-6 shadow-xl border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl ${phase.status === 'completed'
                      ? 'border-teal-200 hover:border-teal-400'
                      : phase.status === 'in-progress'
                        ? 'border-orange-200 hover:border-orange-400'
                        : 'border-gray-200'
                      }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-bold text-gray-900 flex-1">{phase.title}</h3>
                      <span
                        className={`ml-4 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shadow-lg ${phase.status === 'completed'
                          ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white'
                          : phase.status === 'in-progress'
                            ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                            : 'bg-gray-100 text-gray-700'
                          }`}
                      >
                        {phase.status === 'completed'
                          ? '✓ Completed'
                          : phase.status === 'in-progress'
                            ? '● In Progress'
                            : 'Upcoming'}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{phase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="challenges" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Challenges & Next Steps</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-teal-600 to-cyan-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold mb-8 flex items-center text-orange-600">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center mr-4 shadow-lg shadow-orange-500/30">
                  <i className="fas fa-triangle-exclamation text-white"></i>
                </div>
                Challenges
              </h3>
              <div className="space-y-6">
                {challenges.map((challenge, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-6 bg-gradient-to-br from-orange-50 to-white rounded-2xl border-2 border-orange-200 hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                      <i className={`fas ${challenge.icon} text-white`}></i>
                    </div>
                    <p className="text-gray-700 leading-relaxed flex-1">{challenge.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-bold mb-8 flex items-center text-teal-600">
                <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center mr-4 shadow-lg shadow-teal-500/30">
                  <i className="fas fa-arrow-right text-white"></i>
                </div>
                Next Steps
              </h3>
              <div className="space-y-6">
                {nextSteps.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-6 bg-gradient-to-br from-teal-50 to-white rounded-2xl border-2 border-teal-200 hover:shadow-xl hover:shadow-teal-500/20 transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-500/30">
                      <i className={`fas ${step.icon} text-white`}></i>
                    </div>
                    <p className="text-gray-700 leading-relaxed flex-1">{step.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-cyan-600 to-teal-700"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-8 shadow-2xl">
            <i className="fas fa-heart text-white text-4xl"></i>
          </div>
          <h2 className="text-6xl font-bold mb-6 text-white drop-shadow-lg">Thank you!</h2>
          <p className="text-xl text-white/95 mb-12 drop-shadow">
            For your interest in Eye-Dea Labs and our mission to revolutionize glaucoma monitoring
          </p>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 mb-8 max-w-lg mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center">
              <i className="fas fa-address-card mr-3"></i>
              Contact Us
            </h3>
            <a
              href="https://www.linkedin.com/company/eyedea-labs/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center px-8 py-4 bg-white text-teal-600 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-xl"
            >
              <i className="fab fa-linkedin text-2xl mr-3 group-hover:scale-110 transition-transform"></i>
              <span>Connect on LinkedIn</span>
              <i className="fas fa-external-link-alt ml-3 text-sm opacity-70 group-hover:translate-x-1 transition-transform"></i>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#team"
              className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/30 transition-all duration-300 border border-white/30"
            >
              <i className="fas fa-arrow-up mr-2"></i>
              Back to Top
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-gray-950 text-white py-12 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/30">
              <i className="fas fa-eye text-white text-xl"></i>
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">Eye-Dea Labs</h3>
          </div>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Innovating glaucoma monitoring through non-invasive diagnostic technology
          </p>
          <div className="flex justify-center space-x-8 text-gray-400 mb-8 flex-wrap gap-y-2">
            <p className="text-sm hover:text-teal-400 transition-colors">Saee Pangarkar</p>
            <p className="text-sm hover:text-teal-400 transition-colors">Brianna Botello</p>
            <p className="text-sm hover:text-teal-400 transition-colors">Anthony De Luz</p>
            <p className="text-sm hover:text-teal-400 transition-colors">Aditi Rao</p>
          </div>

          <div className="mb-8">
            <a
              href="https://www.linkedin.com/company/eyedea-labs/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-gray-400 hover:text-teal-400 transition-colors"
            >
              <i className="fab fa-linkedin text-2xl mr-2"></i>
              <span className="text-sm">Follow us on LinkedIn</span>
            </a>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-gray-500 text-sm">
            <p>&copy; 2025 Eye-Dea Labs. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}