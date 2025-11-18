"use client";

import { useEffect, useMemo, useState } from 'react';
import { generateProject } from '@/lib/generator';
import type { GeneratedProject } from '@/lib/types';
import { saveProjectToLocal, listProjectsFromLocal } from '@/lib/projects';

export default function GeneratePage() {
  const [niche, setNiche] = useState('Budget travel hacks');
  const [topic, setTopic] = useState('10 airport hacks airlines don\'t want you to know');
  const [lengthSec, setLengthSec] = useState(120);
  const [style, setStyle] = useState<'listicle' | 'story' | 'myth-bust'>('listicle');
  const [tone, setTone] = useState<'educational' | 'hype' | 'calm' | 'dramatic'>('educational');
  const [seed, setSeed] = useState(42);
  const [result, setResult] = useState<GeneratedProject | null>(null);
  const [busy, setBusy] = useState(false);

  const canGenerate = niche.trim().length > 2 && topic.trim().length > 4 && lengthSec >= 20;

  const handleGenerate = () => {
    setBusy(true);
    setTimeout(() => {
      const project = generateProject({ niche, topic, lengthSec, style, tone, seed });
      setResult(project);
      saveProjectToLocal(project);
      setBusy(false);
    }, 0);
  };

  const projects = useMemo(() => listProjectsFromLocal().slice(0, 5), [result]);

  useEffect(() => {
    // Ensure SSR/CSR hydration alignment by referencing localStorage only on client.
  }, []);

  return (
    <div className="grid gap-6">
      <section className="card p-6">
        <h1 className="text-2xl font-semibold mb-4">Generate faceless video</h1>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Niche</label>
            <input className="input" value={niche} onChange={(e) => setNiche(e.target.value)} placeholder="Finance, Fitness, Travel, Tech..." />
          </div>
          <div>
            <label className="label">Video topic</label>
            <input className="input" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Compelling topic or headline" />
          </div>
          <div>
            <label className="label">Target length (seconds)</label>
            <input className="input" type="number" min={20} max={1200} value={lengthSec} onChange={(e) => setLengthSec(parseInt(e.target.value || '60'))} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="label">Format</label>
              <select className="input" value={style} onChange={(e) => setStyle(e.target.value as any)}>
                <option value="listicle">Listicle</option>
                <option value="story">Story</option>
                <option value="myth-bust">Myth?bust</option>
              </select>
            </div>
            <div>
              <label className="label">Tone</label>
              <select className="input" value={tone} onChange={(e) => setTone(e.target.value as any)}>
                <option value="educational">Educational</option>
                <option value="hype">Hype</option>
                <option value="calm">Calm</option>
                <option value="dramatic">Dramatic</option>
              </select>
            </div>
          </div>
          <div>
            <label className="label">Randomness seed</label>
            <input className="input" type="number" value={seed} onChange={(e) => setSeed(parseInt(e.target.value || '0'))} />
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <button className="btn btn-primary" disabled={!canGenerate || busy} onClick={handleGenerate}>
            {busy ? 'Generating?' : 'Generate'}
          </button>
          <a className="btn btn-ghost" href="#examples">Examples</a>
        </div>
      </section>

      {result && (
        <section className="grid gap-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-2">Titles & hooks</h2>
            <div className="grid md:grid-cols-2 gap-3">
              <div>
                <div className="label">Viral titles</div>
                <ul className="list-disc pl-5 text-white/80">
                  {result.titles.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="label">Opening hooks</div>
                <ul className="list-disc pl-5 text-white/80">
                  {result.hooks.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-semibold mb-2">Scene plan</h2>
            <div className="text-sm text-white/70 mb-3">{result.scenes.length} scenes ? ~{Math.round(result.durationSec/60)} min</div>
            <div className="grid gap-4">
              {result.scenes.map((s) => (
                <div key={s.index} className="p-4 rounded-lg border border-white/10 bg-white/5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">Scene {s.index + 1} ? {s.label}</div>
                    <div className="badge">{s.durationSec}s</div>
                  </div>
                  <div className="mt-2 grid md:grid-cols-3 gap-3 text-sm">
                    <div>
                      <div className="label">Narration</div>
                      <p className="text-white/80 whitespace-pre-wrap">{s.narration}</p>
                    </div>
                    <div>
                      <div className="label">On?screen</div>
                      <ul className="list-disc pl-5 text-white/80">
                        {s.onScreenText.map((t) => (<li key={t}>{t}</li>))}
                      </ul>
                    </div>
                    <div>
                      <div className="label">B?roll keywords</div>
                      <div className="flex flex-wrap gap-2">
                        {s.brollKeywords.map((k) => (<span key={k} className="badge">{k}</span>))}
                      </div>
                      <div className="label mt-3">SFX/Music cues</div>
                      <ul className="list-disc pl-5 text-white/80">
                        {s.sfxCues.map((c) => (<li key={c}>{c}</li>))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="card p-6">
              <h3 className="font-semibold mb-2">Full script</h3>
              <textarea className="input h-60" readOnly value={result.fullScript} />
            </div>
            <div className="card p-6">
              <h3 className="font-semibold mb-2">SRT captions</h3>
              <textarea className="input h-60" readOnly value={result.srt} />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a className="btn btn-primary" href={makeBlobUrl(result.fullScript, 'text/plain')} download={`${result.slug}-script.txt`}>Download Script</a>
            <a className="btn btn-ghost" href={makeBlobUrl(JSON.stringify(result, null, 2), 'application/json')} download={`${result.slug}.json`}>Download JSON</a>
            <a className="btn btn-ghost" href={makeBlobUrl(result.srt, 'text/plain')} download={`${result.slug}.srt`}>Download SRT</a>
            <a className="btn btn-ghost" href={makeBlobUrl(toCSVTimeline(result), 'text/csv')} download={`${result.slug}-timeline.csv`}>Download Timeline CSV</a>
          </div>
        </section>
      )}

      <section id="examples" className="card p-6">
        <h2 className="text-xl font-semibold mb-2">Recent projects</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((p) => (
            <div key={p.id} className="p-4 rounded-lg border border-white/10 bg-white/5">
              <div className="font-semibold">{p.topic}</div>
              <div className="text-white/60 text-sm">{p.niche} ? {Math.round(p.durationSec/60)} min</div>
              <div className="mt-2 text-white/70 text-sm line-clamp-3 whitespace-pre-wrap">{p.fullScript.slice(0, 200)}{p.fullScript.length > 200 ? '?' : ''}</div>
            </div>
          ))}
          {projects.length === 0 && <div className="text-white/60">No projects yet.</div>}
        </div>
      </section>
    </div>
  );
}

function makeBlobUrl(content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  return URL.createObjectURL(blob);
}

function toCSVTimeline(project: GeneratedProject) {
  const header = ['scene_index','start_sec','end_sec','label','narration','on_screen','broll_keywords','sfx_cues'];
  const rows = project.scenes.map((s) => [
    s.index + 1,
    s.startSec.toFixed(2),
    s.endSec.toFixed(2),
    quote(s.label),
    quote(s.narration.replace(/\n/g,' ')),
    quote(s.onScreenText.join(' | ')),
    quote(s.brollKeywords.join(' | ')),
    quote(s.sfxCues.join(' | ')),
  ]);
  return [header.join(','), ...rows.map(r => r.join(','))].join('\n');
}

function quote(s: string) {
  return '"' + s.replace(/"/g, '""') + '"';
}
