import React, { useEffect } from 'react'
import { X, Sparkles, CheckCircle2, Layers, ShieldCheck } from 'lucide-react'
import PrototypeVisual from './PrototypeVisual'

export default function PrototypeModal({ prototype, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  if (!prototype) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="prototype-modal-title"
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-700/80 shadow-2xl shadow-indigo-950/50 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-slate-800">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-xs font-medium text-indigo-300 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              {prototype.category}
            </span>
            <h3 id="prototype-modal-title" className="text-xl sm:text-2xl font-bold text-white">
              {prototype.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          <PrototypeVisual type={prototype.visualType} videoUrl={prototype.videoUrl} showControls />

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">The Problem</h4>
              <p className="text-sm text-slate-300 leading-relaxed">{prototype.problem}</p>
            </div>
            <div className="rounded-xl bg-indigo-950/30 border border-indigo-500/25 p-4">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-300 mb-2">AI Prototype Solution</h4>
              <p className="text-sm text-slate-200 leading-relaxed">{prototype.solution}</p>
            </div>
          </div>

          {/* Workflow steps */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              End-to-End Workflow
            </h4>
            <ol className="grid sm:grid-cols-2 gap-2.5">
              {prototype.workflow.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 rounded-lg bg-slate-950/60 border border-slate-800/80 p-3 text-sm text-slate-300"
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Impact + Tech Stack */}
          <div className="rounded-xl bg-emerald-950/25 border border-emerald-500/25 p-4 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 mb-1">Business & Product Impact</h4>
              <p className="text-sm text-emerald-100">{prototype.impact}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {prototype.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              {prototype.domainNote}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
