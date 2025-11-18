"use client";

import { listProjectsFromLocal } from '@/lib/projects';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ProjectsPage() {
  const [ready, setReady] = useState(false);
  const [projects, setProjects] = useState(listProjectsFromLocal());

  useEffect(() => {
    setReady(true);
    setProjects(listProjectsFromLocal());
  }, []);

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <Link href="/generate" className="btn btn-primary">New project</Link>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="card p-4">
            <div className="font-semibold">{p.topic}</div>
            <div className="text-white/60 text-sm">{p.niche} ? {Math.round(p.durationSec/60)} min ? {p.scenes.length} scenes</div>
            <div className="mt-2 text-white/70 text-sm line-clamp-3 whitespace-pre-wrap">{p.fullScript.slice(0, 240)}{p.fullScript.length > 240 ? '?' : ''}</div>
            <div className="mt-3 flex gap-2">
              <a className="btn btn-ghost" href={makeBlobUrl(JSON.stringify(p, null, 2), 'application/json')} download={`${p.slug}.json`}>JSON</a>
              <a className="btn btn-ghost" href={makeBlobUrl(p.srt, 'text/plain')} download={`${p.slug}.srt`}>SRT</a>
            </div>
          </div>
        ))}
        {projects.length === 0 && ready && (<div className="text-white/60">No saved projects yet. Generate one first.</div>)}
      </div>
    </div>
  );
}

function makeBlobUrl(content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  return URL.createObjectURL(blob);
}
