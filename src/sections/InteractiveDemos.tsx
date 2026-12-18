import { Link } from 'react-router';
import { ArrowRight, MousePointerClick } from 'lucide-react';

const scenarios = [
  { label: 'OffGrid', image: '/mwc-offgrid.jpg' },
  { label: 'Emergency CommsBox', image: '/mwc-commsbox.jpg' },
  { label: 'Railway Safety', image: '/mwc-railway.jpg' },
  { label: 'Disaster Response', image: '/mwc-disaster.jpg' },
  { label: 'Enterprise IoT', image: '/mwc-enterprise.jpg' },
  { label: 'Remote Connectivity', image: '/mwc-remote.jpg' },
];

export default function InteractiveDemos() {
  return (
    <section id="demos" className="relative z-10 bg-white">
      <div className="section-inner">
        <div className="max-w-3xl">
          <span className="section-tag animate-on-scroll">Interactive Demos</span>
          <h2 className="section-title animate-on-scroll">See the solutions in action</h2>
          <p className="section-desc animate-on-scroll">
            Explore our products and real-world use cases in an interactive walkthrough. Each scenario starts
            with the problem on the ground and shows how Tenbel solves it.
          </p>
        </div>

        <Link
          to="/mwc"
          className="animate-on-scroll group relative block overflow-hidden rounded-2xl border border-[#e2e8f0] shadow-card-hover no-underline"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3">
            {scenarios.map(({ label, image }) => (
              <div key={label} className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(10,10,30,0.85)] via-[rgba(10,10,30,0.25)] to-transparent" />
                <span className="absolute bottom-3 left-4 text-[0.85rem] font-semibold text-white">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 bg-[#0f0f1f] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[rgba(232,48,122,0.15)] text-[#E8307A]">
                <MousePointerClick size={20} />
              </span>
              <div>
                <p className="m-0 text-[1.05rem] font-semibold text-white">Product &amp; Use-Case Showcase</p>
                <p className="m-0 text-[0.85rem] text-[#94a3b8]">Products, problems and solutions, scenario by scenario</p>
              </div>
            </div>
            <span className="btn-primary self-start sm:self-auto">
              Launch demo
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
