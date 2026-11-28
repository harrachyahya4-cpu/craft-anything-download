import { ArrowDownToLine, ArrowUpRight, Check, Github, ShieldCheck, Sparkles } from 'lucide-react';

const screenshotUrl = 'https://github.com/storytold/craft-anything/raw/main/docs/images/project-website.png';
const releaseUrl = 'https://github.com/storytold/craft-anything/releases/download/v0.6.1/craft-anything-0.6.1-windows-x64.msi';
const repositoryUrl = 'https://github.com/storytold/craft-anything';

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07111f] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-[-18rem] h-[42rem] w-[42rem] -translate-x-[65%] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute right-[-12rem] top-[18rem] h-[34rem] w-[34rem] rounded-full bg-violet-600/20 blur-[150px]" />
        <div className="absolute bottom-[-18rem] left-[18%] h-[32rem] w-[32rem] rounded-full bg-cyan-500/10 blur-[160px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(47,105,190,0.16),transparent_34rem)]" />
      </div>

      <nav className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-12">
        <a href="#top" className="group flex items-center gap-3" aria-label="Craft Anything home">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/10 shadow-lg shadow-black/20 transition group-hover:border-white/30">
            <img
              src="https://github.com/storytold/craft-anything/raw/main/assets/app-icon/hicolor/256x256/apps/ai.storyteller.craft-anything.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </span>
          <span className="text-sm font-semibold tracking-[-0.01em] text-white/90">Craft Anything</span>
        </a>

        <a
          href={repositoryUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
        >
          <Github size={16} strokeWidth={1.8} />
          <span className="hidden sm:inline">View on GitHub</span>
          <ArrowUpRight size={15} strokeWidth={1.8} />
        </a>
      </nav>

      <section id="top" className="relative mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-16 text-center sm:px-10 sm:pt-20 lg:px-12 lg:pb-32 lg:pt-24">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/15 bg-blue-400/[0.08] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.19em] text-blue-200/90 shadow-lg shadow-blue-950/20">
          <Sparkles size={14} strokeWidth={1.8} />
          <span>Free and open source</span>
        </div>

        <h1 className="max-w-4xl text-balance text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-8xl">
          Understand anything.
          <span className="block bg-gradient-to-r from-blue-200 via-white to-violet-200 bg-clip-text text-transparent">Craft your own.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
          Study how websites, apps, and games work, then build your own version with an AI coding agent. Inspect, create, compare, and refine in one focused workspace.
        </p>

        <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href={releaseUrl}
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-white px-7 text-base font-semibold text-[#0a1728] shadow-[0_16px_40px_rgba(65,137,255,0.22)] transition duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-[0_20px_50px_rgba(65,137,255,0.32)] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-[#07111f]"
          >
            <ArrowDownToLine size={19} strokeWidth={2.2} />
            <span>Download for Windows</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
          </a>
          <span className="text-sm text-slate-400">Windows 10 and 11 · 64-bit</span>
        </div>

        <figure className="mt-14 w-full max-w-[1160px] sm:mt-16">
          <div className="relative rounded-[1.5rem] border border-white/[0.14] bg-white/[0.055] p-2 shadow-[0_30px_90px_rgba(0,0,0,0.48)] backdrop-blur-sm sm:rounded-[2rem] sm:p-3">
            <div className="pointer-events-none absolute -inset-px rounded-[1.5rem] bg-gradient-to-br from-blue-300/25 via-transparent to-violet-400/20 opacity-70 sm:rounded-[2rem]" />
            <div className="relative overflow-hidden rounded-[1.05rem] border border-black/30 bg-[#101827] sm:rounded-[1.45rem]">
              <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.08] bg-[#0d1522] px-4 sm:h-10 sm:px-5">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="ml-3 text-[10px] font-medium tracking-[0.16em] text-slate-500 uppercase">Craft Anything</span>
              </div>
              <img
                src={screenshotUrl}
                alt="Craft Anything showing a website project with progress checks, an approval card, and a project plan"
                className="block h-auto w-full"
              />
            </div>
          </div>
          <figcaption className="mt-5 flex flex-col items-center justify-center gap-2 text-sm text-slate-400 sm:flex-row sm:gap-3">
            <span className="inline-flex items-center gap-2"><Check size={15} className="text-blue-300" strokeWidth={2.4} /> Real interface from the Craft Anything project</span>
            <span className="hidden text-slate-600 sm:inline">•</span>
            <a href={repositoryUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-slate-300 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/60">
              Official GitHub repository <ArrowUpRight size={14} strokeWidth={1.8} />
            </a>
          </figcaption>
        </figure>

        <div className="mt-16 grid w-full max-w-3xl grid-cols-1 gap-4 text-left sm:mt-20 sm:grid-cols-3 sm:gap-6">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 backdrop-blur-sm">
            <ShieldCheck size={20} className="mb-4 text-blue-300" strokeWidth={1.7} />
            <p className="text-sm font-semibold text-white">Evidence-backed</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Every finding is grounded in what the tools actually inspect.</p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 backdrop-blur-sm">
            <Sparkles size={20} className="mb-4 text-violet-300" strokeWidth={1.7} />
            <p className="text-sm font-semibold text-white">Agent-ready</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Work with the coding agent already on your computer.</p>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-5 backdrop-blur-sm">
            <Check size={20} className="mb-4 text-cyan-300" strokeWidth={1.7} />
            <p className="text-sm font-semibold text-white">Compare and refine</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">See what differs, then keep improving until it feels right.</p>
          </div>
        </div>
      </section>

      <footer className="relative border-t border-white/[0.08] px-6 py-7 sm:px-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <span>Craft Anything · Made by the ArtCraft team and community</span>
          <a href={repositoryUrl} target="_blank" rel="noreferrer" className="transition hover:text-slate-300">Open source on GitHub</a>
        </div>

        <div className="mx-auto mt-7 max-w-7xl border-t border-white/[0.06] pt-7 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">A Personal Touch</p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Made with the intention of making Craft Anything easier to discover and download.
            <br className="hidden sm:block" />
            I hope you enjoy trying it. Thank you for giving this project a chance!
          </p>
          <a
            href="https://github.com/harrachyahya4-cpu"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
          >
            <Github size={14} strokeWidth={1.8} />
            <span>Download page by Yahya</span>
            <ArrowUpRight size={13} strokeWidth={1.8} />
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
