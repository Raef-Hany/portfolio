import { profile } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t-4 border-ember bg-primary">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 font-mono text-xs uppercase tracking-[0.2em] text-secondary md:flex-row md:items-center md:justify-between md:px-16">
        <p>(c) {new Date().getFullYear()} Raef Hany &middot; built with next.js + three.js</p>
        <div className="flex flex-wrap items-center gap-5">
          <a className="hover:text-ember" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-ember" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-ember" href={`mailto:${profile.email}`}>Email</a>
          <a className="hover:text-ember" href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
