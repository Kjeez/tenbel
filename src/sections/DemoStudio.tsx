import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CirclePlay,
  Clapperboard,
  MousePointerClick,
  PenTool,
  Rocket,
  Route,
  Sparkles,
  Target,
} from 'lucide-react';

const steps = [
  {
    icon: Target,
    short: 'Goal',
    title: 'Define the goal and audience',
    summary: 'Every screen should feel like it was built for the buyer watching it.',
    points: [
      'Tailor the demo to one ideal customer profile and their daily workflow',
      'Focus on one core problem and the 1–3 capabilities that solve it fastest',
      'Agree the conversion goal up front: a free trial, a sales call or a quote',
    ],
  },
  {
    icon: Route,
    short: 'Story',
    title: 'Plan the storyboard and flow',
    summary: 'A short, focused path to the moment your product clicks.',
    points: [
      'Open on a screen the buyer recognises, never a blank login page',
      'Keep it to 6–10 steps built around the "aha" moment',
      'Finish on the result: the outcome or value the customer gains',
    ],
  },
  {
    icon: Clapperboard,
    short: 'Capture',
    title: 'Choose the format and capture the UI',
    summary: 'The right format for the job, with clean, production-quality screens.',
    points: [
      'Clickable walkthroughs for self-serve, short videos for linear stories, prototypes for products still in development',
      'Pixel-accurate HTML or screen captures of the real workflow',
      'Sensitive data, placeholder text and stale dates cleaned out before launch',
    ],
  },
  {
    icon: Sparkles,
    short: 'Polish',
    title: 'Add storytelling and polish',
    summary: 'Annotations that explain why a feature matters, not just where to click.',
    points: [
      'Benefit-driven tooltips and hotspots written for your buyer',
      'Subtle zooms, highlights and chapters that guide attention',
      'A clear call to action at the end, or as a sticky button throughout',
    ],
  },
  {
    icon: Rocket,
    short: 'Launch',
    title: 'Publish, measure and iterate',
    summary: 'Put the demo everywhere buyers are, then keep making it better.',
    points: [
      'Embedded on your website, in sales follow-ups and in onboarding, without a form gate',
      'Tested and adapted for phones as well as desktops',
      'Completion, drop-off and CTA analytics used to cut weak steps and refresh screens',
    ],
  },
];

const formats = [
  { icon: MousePointerClick, title: 'Interactive walkthroughs', desc: 'Clickable, self-serve product tours' },
  { icon: CirclePlay, title: 'Demo videos', desc: 'Short, linear product stories' },
  { icon: PenTool, title: 'Clickable prototypes', desc: 'For products still being built' },
];

export default function DemoStudio() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const StepIcon = step.icon;

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="demo-studio" className="relative z-10 overflow-hidden bg-[#0f0f1f]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-[rgba(232,48,122,0.18)] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-[rgba(192,38,211,0.12)] blur-[120px]"
      />

      <div className="section-inner">
        <div className="max-w-3xl">
          <span className="section-tag animate-on-scroll">New Vertical</span>
          <h2 className="section-title animate-on-scroll !text-white">
            Interactive product demos, built for you
          </h2>
          <p className="section-desc animate-on-scroll !text-[#94a3b8]">
            We now design and build interactive demos for other companies. We turn complex products into short,
            clickable walkthroughs that get buyers to the "aha" moment in minutes. It's the same approach behind
            our own showcase.
          </p>
        </div>

        {/* Process walkthrough */}
        <div className="animate-on-scroll grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* Step selector: numbered row on mobile, full list on desktop */}
          <ol className="m-0 grid list-none grid-cols-5 gap-2 p-0 lg:grid-cols-1 lg:gap-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === active;
              const isDone = i < active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex w-full cursor-pointer flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center transition-all duration-300 lg:flex-row lg:items-start lg:gap-4 lg:px-5 lg:py-4 lg:text-left ${
                      isActive
                        ? 'border-[rgba(232,48,122,0.5)] bg-[rgba(232,48,122,0.1)]'
                        : 'border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] hover:border-[rgba(255,255,255,0.18)]'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? 'bg-gradient-to-br from-[#E8307A] to-[#c026d3] text-white'
                          : isDone
                            ? 'bg-[rgba(232,48,122,0.15)] text-[#E8307A]'
                            : 'bg-[rgba(255,255,255,0.06)] text-[#94a3b8]'
                      }`}
                    >
                      {isDone ? <Check size={18} /> : <Icon size={18} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.65rem] font-bold tracking-[0.15em] text-[#E8307A]">
                        0{i + 1}
                        <span className="hidden lg:inline"> / {s.short.toUpperCase()}</span>
                      </span>
                      <span
                        className={`hidden text-[0.95rem] font-semibold lg:block ${
                          isActive ? 'text-white' : 'text-[#cbd5e1]'
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="block text-[0.7rem] font-medium text-[#cbd5e1] lg:hidden">{s.short}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Active step */}
          <div className="relative flex flex-col rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] p-6 backdrop-blur sm:p-8">
            <div className="mb-6 h-1 w-full overflow-hidden rounded-full bg-[rgba(255,255,255,0.08)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E8307A] to-[#c026d3] transition-all duration-500"
                style={{ width: `${((active + 1) / steps.length) * 100}%` }}
              />
            </div>

            <div key={active} className="demo-step-in flex-1">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(232,48,122,0.15)] text-[#E8307A]">
                  <StepIcon size={20} />
                </span>
                <span className="text-[0.75rem] font-semibold tracking-[0.12em] text-[#94a3b8]">
                  STEP {active + 1} OF {steps.length}
                </span>
              </div>
              <h3 className="mb-2 text-[1.4rem] font-bold leading-tight text-white sm:text-[1.6rem]">{step.title}</h3>
              <p className="mb-6 text-[0.95rem] leading-relaxed text-[#94a3b8]">{step.summary}</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {step.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[0.92rem] leading-relaxed text-[#e2e8f0]">
                    <Check size={16} className="mt-1 shrink-0 text-[#E8307A]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setActive((a) => Math.max(0, a - 1))}
                disabled={active === 0}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-[rgba(255,255,255,0.15)] bg-transparent px-4 py-2 text-[0.8rem] font-medium text-[#cbd5e1] transition-colors hover:border-[rgba(255,255,255,0.35)] disabled:cursor-default disabled:opacity-30"
              >
                <ArrowLeft size={14} />
                Back
              </button>
              {active < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setActive((a) => a + 1)}
                  className="btn-primary cursor-pointer border-none"
                >
                  Next step
                  <ArrowRight size={16} />
                </button>
              ) : (
                <button type="button" onClick={scrollToContact} className="btn-primary cursor-pointer border-none">
                  Plan your demo
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Formats + CTA */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {formats.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="animate-on-scroll flex items-center gap-4 rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[rgba(255,255,255,0.06)] text-[#E8307A]">
                <Icon size={20} />
              </span>
              <div>
                <p className="m-0 text-[0.95rem] font-semibold text-white">{title}</p>
                <p className="m-0 text-[0.8rem] text-[#94a3b8]">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="animate-on-scroll mt-10 flex flex-wrap items-center gap-4">
          <button type="button" onClick={scrollToContact} className="btn-primary cursor-pointer border-none">
            Plan your demo
            <ArrowRight size={16} />
          </button>
          <Link
            to="/mwc"
            className="flex items-center gap-2 text-[0.9rem] font-medium text-[#cbd5e1] no-underline transition-colors hover:text-white"
          >
            See an example: our product showcase
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes demo-step-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .demo-step-in { animation: demo-step-in 0.35s ease-out; }
        @media (prefers-reduced-motion: reduce) {
          .demo-step-in { animation: none; }
        }
      `}</style>
    </section>
  );
}
