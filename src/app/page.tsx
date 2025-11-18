import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="grid gap-8">
      <section className="card p-8">
        <h1 className="text-3xl font-bold mb-2">Viral faceless videos, generated end?to?end</h1>
        <p className="text-white/70 max-w-2xl">Turn a niche topic into high?retention scripts, scene plans, SRT captions, B?roll prompts, and thumbnails. No camera. No excuses.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/generate" className="btn btn-primary">Create a video</Link>
          <Link href="/thumbnail" className="btn btn-ghost">Design a thumbnail</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {[
          { title: 'Hooks that stop the scroll', desc: 'Proven opening patterns tailored to your niche and length.' },
          { title: 'Scene?by?scene scripts', desc: 'Narration, on?screen text, sound cues, and B?roll keywords.' },
          { title: 'One?click exports', desc: 'TXT, JSON, CSV timeline, and SRT captions for editors.' },
        ].map((item) => (
          <div key={item.title} className="card p-6">
            <h3 className="font-semibold mb-1">{item.title}</h3>
            <p className="text-white/70 text-sm">{item.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
