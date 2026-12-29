"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, NotebookPen } from "lucide-react";
import { lessonPath } from "@/lib/paths";
import { SUBJECT_INFO } from "@/lib/subject-meta";
import type { Subject } from "@/lib/types";

type Note = {
  lessonId: string;
  lessonTitle: string;
  subject: string;
  grade: string;
  content: string;
  timestamp: number;
};

export default function AnotacoesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filter, setFilter] = useState<string>("all");

  const loadNotes = () => {
    const allNotes: Note[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith("note_")) {
        const noteData = localStorage.getItem(key);
        if (noteData) {
          try { allNotes.push(JSON.parse(noteData)); } catch (e) { console.error("Error parsing note:", e); }
        }
      }
    }
    allNotes.sort((a, b) => b.timestamp - a.timestamp);
    setNotes(allNotes);
  };

  useEffect(() => { loadNotes(); }, []);

  const deleteNote = (lessonId: string) => {
    if (confirm("Tem certeza que deseja apagar esta anotação?")) {
      localStorage.removeItem(`note_${lessonId}`);
      loadNotes();
    }
  };

  const filteredNotes = filter === "all" ? notes : notes.filter((note) => note.subject === filter);
  const subjects = Array.from(new Set(notes.map((n) => n.subject)));

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8 flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 text-amber-300">
            <NotebookPen className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300/80">Estudo</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">Minhas anotações</h1>
            <p className="mt-2 text-slate-400">
              {notes.length === 0 ? "Você ainda não tem anotações." : `${notes.length} ${notes.length === 1 ? "anotação salva" : "anotações salvas"}.`}
            </p>
          </div>
        </div>

        {notes.length > 0 && (
          <div className="mb-6 flex gap-2 flex-wrap">
            <button onClick={() => setFilter("all")} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === "all" ? "bg-blue-600 text-white" : "bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:bg-white/[0.08]"}`}>
              Todas
            </button>
            {subjects.map((subject) => (
              <button key={subject} onClick={() => setFilter(subject)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${filter === subject ? "bg-blue-600 text-white" : "bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:bg-white/[0.08]"}`}>
                {SUBJECT_INFO[subject as Subject]?.name ?? subject}
              </button>
            ))}
          </div>
        )}

        {filteredNotes.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-12 text-center">
            <div className="text-5xl mb-4">📝</div>
            <h2 className="text-xl font-semibold text-white mb-2">Nenhuma anotação ainda</h2>
            <p className="text-slate-400 mb-6">Faça anotações durante as aulas para revisá-las depois.</p>
            <Link href="/subjects" className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
              Explorar aulas
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotes.map((note) => {
              const info = SUBJECT_INFO[note.subject as Subject];
              return (
                <div key={note.lessonId} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 hover:border-blue-500/30 transition-colors">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="min-w-0">
                      <Link href={lessonPath(note.subject, note.grade, note.lessonId)} className="text-lg font-semibold text-white hover:text-blue-300 transition-colors">
                        {note.lessonTitle}
                      </Link>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-2">
                        <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-300">{info?.name ?? note.subject}</span>
                        <span>{note.grade}</span>
                        <span>•</span>
                        <span>{new Date(note.timestamp).toLocaleDateString("pt-BR")}</span>
                      </div>
                    </div>
                    <button onClick={() => deleteNote(note.lessonId)} className="shrink-0 inline-flex items-center gap-2 text-sm text-red-300 hover:text-red-200 transition-colors" title="Apagar anotação">
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Apagar</span>
                    </button>
                  </div>
                  <div className="bg-slate-900/60 rounded-xl p-4 border border-white/[0.05]">
                    <p className="text-slate-300 whitespace-pre-wrap text-sm leading-relaxed">{note.content}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
