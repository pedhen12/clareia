"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { data } from "@/lib/data";
import { useEffect, useState } from "react";
import PomodoroTimer from "@/components/PomodoroTimer";
import AchievementToast from "@/components/AchievementToast";
import { useCompletedLessons } from "@/hooks/useCompletedLessons";
import type { Subject } from "@/lib/types";
import { SUBJECT_INFO } from "@/lib/subject-meta";
import { lessonPath, subjectGradePath } from "@/lib/paths";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function LessonPage() {
  const params = useParams();
  const subject = params.subject as string;
  const grade = decodeURIComponent(params.grade as string);
  const lessonId = params.lesson as string;
  const info = SUBJECT_INFO[subject as Subject];

  const { completedLessons, completeLesson, isLessonCompleted } = useCompletedLessons();
  const [videoError, setVideoError] = useState(false);
  const [showAchievement, setShowAchievement] = useState(false);
  const [achievementMessage, setAchievementMessage] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);
  const [note, setNote] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [shareHint, setShareHint] = useState<"idle" | "shared">("idle");

  const subjectData = data.find((d) => d.subject === subject && d.grade === grade);
  const lesson = subjectData?.lessons.find((l) => l.id === lessonId);
  const lessons = subjectData?.lessons || [];
  const currentIndex = lessons.findIndex((l) => l.id === lessonId);
  const relatedLessons = lessons.slice(currentIndex + 1, currentIndex + 4);

  const isCompleted = isLessonCompleted(lessonId);

  useEffect(() => {
    // Save last visited lesson
    if (lesson) {
      localStorage.setItem('last_lesson', lessonPath(subject, grade, lessonId));
      localStorage.setItem('last_lesson_title', lesson.title);
      
      // Add to watch history
      const history = JSON.parse(localStorage.getItem('watch_history') || '[]');
      const newEntry = { 
        lessonId, 
        subject, 
        grade, 
        title: lesson.title, 
        timestamp: Date.now() 
      };
      const updated = [newEntry, ...history.filter((h: { lessonId: string }) => h.lessonId !== lessonId)].slice(0, 10);
      localStorage.setItem('watch_history', JSON.stringify(updated));
    }

    // Check if lesson is favorited
    const favIds = JSON.parse(localStorage.getItem('favorite_lessons') || '[]');
    setIsFavorite(favIds.includes(lessonId));
    
    // Load existing note
    const savedNote = localStorage.getItem(`note_${lessonId}`);
    if (savedNote) {
      try {
        const noteData = JSON.parse(savedNote);
        setNote(noteData.content || '');
      } catch (e) {
        console.error('Error loading note:', e);
      }
    }
  }, [subject, grade, lessonId, lesson]);

  const toggleFavorite = () => {
    const favIds = JSON.parse(localStorage.getItem('favorite_lessons') || '[]');
    let updated;
    if (favIds.includes(lessonId)) {
      updated = favIds.filter((id: string) => id !== lessonId);
      setIsFavorite(false);
    } else {
      updated = [...favIds, lessonId];
      setIsFavorite(true);
    }
    localStorage.setItem('favorite_lessons', JSON.stringify(updated));
  };

  const saveNote = () => {
    if (!lesson) return;
    
    const noteData = {
      lessonId,
      lessonTitle: lesson.title,
      subject,
      grade,
      content: note,
      timestamp: Date.now(),
    };
    
    localStorage.setItem(`note_${lessonId}`, JSON.stringify(noteData));
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 2000);
  };

  const handleLessonComplete = async () => {
    const result = await completeLesson(lessonId, { subject, grade });
    
    if (result.success && !result.alreadyCompleted) {
      // Check for achievements
      const completedCount = completedLessons.length + 1;
      
      // Import and check achievements
      const { checkNewAchievements } = await import('@/lib/achievements');
      const profile = JSON.parse(localStorage.getItem('user_profile') || '{}');
      const studyDays = JSON.parse(localStorage.getItem('study_days') || '[]');
      
      // Calculate streak
      let streak = 0;
      if (studyDays.length > 0) {
        const sortedDays = [...studyDays].sort().reverse();
        for (let i = 0; i < sortedDays.length; i++) {
          const expectedDate = new Date();
          expectedDate.setDate(expectedDate.getDate() - i);
          const expectedDateStr = expectedDate.toISOString().split('T')[0];
          if (sortedDays[i] === expectedDateStr) {
            streak++;
          } else {
            break;
          }
        }
      }
      
      const newAchievements = checkNewAchievements({
        completedLessons: completedCount,
        streak,
        quizzesTaken: 0,
        points: profile.points || 0,
      });
      
      if (newAchievements.length > 0) {
        setAchievementMessage(`🏆 Nova conquista: ${newAchievements[0].title}!`);
        setShowAchievement(true);
      } else if (completedCount === 1) {
        setAchievementMessage("Primeira aula concluída! 🎓");
        setShowAchievement(true);
      } else if (completedCount === 5) {
        setAchievementMessage("5 aulas concluídas! Continue assim! 🌟");
        setShowAchievement(true);
      } else if (completedCount === 10) {
        setAchievementMessage("10 aulas concluídas! Você está arrasando! 🔥");
        setShowAchievement(true);
      }
    }
  };

  if (!lesson) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-slate-400">Aula não encontrada</p>
      </div>
    );
  }

  const shareLesson = async () => {
    const url =
      typeof window !== "undefined"
        ? `${window.location.origin}${lessonPath(subject, grade, lessonId)}`
        : "";
    const nav = typeof navigator !== "undefined" ? navigator : null;
    if (nav?.share) {
      try {
        await nav.share({
          title: `${lesson.title} — Clareia`,
          text: lesson.description,
          url,
        });
        setShareHint("shared");
        setTimeout(() => setShareHint("idle"), 2000);
      } catch {
        /* usuário cancelou ou falhou */
      }
    }
  };

  return (
    <>
      <AchievementToast 
        message={achievementMessage} 
        show={showAchievement} 
        onClose={() => setShowAchievement(false)} 
      />
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Matérias", href: "/subjects" },
          { label: info?.name ?? subject, href: `/subjects/${subject}` },
          { label: grade, href: subjectGradePath(subject, grade) },
          { label: lesson.title },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-8">
        <Link
          href={subjectGradePath(subject, grade)}
          className="text-blue-400 hover:text-blue-300 transition-colors mb-4 inline-block"
        >
          ← Voltar
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-4xl font-bold text-white mb-2">
              {info?.icon} {lesson.title}
            </h1>
            <p className="text-slate-400">{lesson.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={async () => {
                  const url =
                    typeof window !== "undefined"
                      ? `${window.location.origin}${lessonPath(subject, grade, lessonId)}`
                      : "";
                  try {
                    await navigator.clipboard.writeText(url);
                    setLinkCopied(true);
                    setTimeout(() => setLinkCopied(false), 2000);
                  } catch {
                    prompt("Copie o link:", url);
                  }
                }}
                className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-200 transition hover:border-blue-500 hover:text-white"
              >
                {linkCopied ? "✓ Copiado!" : "🔗 Copiar link da aula"}
              </button>
              {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
                <button
                  type="button"
                  onClick={shareLesson}
                  className="rounded-lg border border-slate-600 bg-slate-800 px-3 py-1.5 text-sm text-slate-200 transition hover:border-emerald-500 hover:text-white"
                >
                  {shareHint === "shared" ? "✓ Enviado!" : "📤 Compartilhar"}
                </button>
              )}
            </div>
          </div>
          <button 
            onClick={toggleFavorite}
            className={`shrink-0 text-3xl transition-all transform hover:scale-110 ${
              isFavorite ? 'text-red-500' : 'text-slate-500 hover:text-red-400'
            }`}
            title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Video Player */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden mb-6">
            <div className="relative aspect-video w-full overflow-hidden bg-black">
              {videoError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-900">
                  <div className="text-5xl">📺</div>
                  <p className="text-white font-bold">Vídeo indisponível no player</p>
                  <a 
                    href={`https://youtube.com/watch?v=${lesson.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                  >
                    Assistir no YouTube →
                  </a>
                </div>
              ) : (
                <iframe
                  className="absolute inset-0 h-full w-full border-0"
                  src={`https://www.youtube.com/embed/${lesson.videoId}?rel=0&modestbranding=1&playsinline=1`}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  onError={() => setVideoError(true)}
                />
              )}
            </div>
            <div className="text-center mt-2">
              <a 
                href={`https://youtube.com/watch?v=${lesson.videoId}`} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 text-xs hover:text-blue-400 transition-colors"
              >
                📺 Abrir no YouTube →
              </a>
            </div>
          </div>

          {/* Lesson Info */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-white mb-4">Sobre esta aula</h2>
            <div className="flex items-center gap-4 text-slate-400 mb-6">
              <span>⏱️ Duração: {lesson.duration} minutos</span>
              <span>📚 {grade}</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              {lesson.description}
            </p>

            {isCompleted && (
              <div className="bg-green-900/30 border border-green-700 rounded-lg p-4 mb-6 text-green-400 flex items-center gap-2">
                <span>✓</span> Aula marcada como concluída
              </div>
            )}

            <button
              onClick={handleLessonComplete}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors mb-4"
            >
              {isCompleted ? "✓ Aula Concluída" : "Marcar como Concluída"}
            </button>

            <Link
              href={lessonPath(subject, grade, lessonId, "/quiz")}
              className="block w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition-colors text-center"
            >
              Ir para Quiz →
            </Link>
          </div>

          {/* Notes Section */}
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">✍️ Anotações</h2>
              {notesSaved && (
                <span className="text-green-400 text-sm">Salvo!</span>
              )}
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Anote os pontos importantes desta aula..."
              className="w-full bg-slate-900/50 border border-slate-600 rounded-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all min-h-[120px] resize-y"
            />
            <div className="flex gap-3 mt-3">
              <button
                onClick={saveNote}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors"
              >
                Salvar Anotação
              </button>
              <Link
                href="/anotacoes"
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-lg transition-colors"
              >
                Ver Todas
              </Link>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Próximos Passos</h3>
            <ol className="space-y-3 text-slate-400">
              <li className={`flex gap-3 ${isCompleted ? "text-green-400" : ""}`}>
                <span>1.</span>
                <span>{isCompleted ? "✓" : ""} Assistir a aula</span>
              </li>
              <li className="flex gap-3">
                <span>2.</span>
                <span>Fazer o quiz</span>
              </li>
              <li className="flex gap-3">
                <span>3.</span>
                <span>Ganhar pontos</span>
              </li>
              <li className="flex gap-3">
                <span>4.</span>
                <span>Use o Tutor de IA para tirar dúvidas</span>
              </li>
            </ol>
          </div>

          <div className="mt-6 bg-slate-800 border border-slate-700 rounded-lg p-6">
            <h3 className="text-lg font-bold text-white mb-4">Dica de Estudo</h3>
            <p className="text-slate-400 text-sm">
              Assista à aula completa e anote os pontos importantes antes de fazer o quiz. Isso vai ajudar você a se lembrar melhor do conteúdo!
            </p>
            <div className="mt-4">
              <Link href="/tutor" className="block w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 rounded-lg transition-colors text-center text-sm">
                🤖 Perguntar ao Tutor
              </Link>
            </div>
          </div>

          {/* Pomodoro Timer */}
          <div className="mt-6">
            <PomodoroTimer />
          </div>
        </div>
      </div>

      {/* Related Lessons Section */}
      {relatedLessons.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Próximas Aulas</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedLessons.map((nextLesson) => (
              <Link
                key={nextLesson.id}
                href={lessonPath(subject, grade, nextLesson.id)}
                className="group block"
              >
                <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 transition-all duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">🎬</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white mb-1 truncate">
                        {nextLesson.title}
                      </h3>
                      <p className="text-slate-400 text-sm line-clamp-2 mb-2">
                        {nextLesson.description}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span>⏱️ {nextLesson.duration} min</span>
                        <span className="text-blue-400 group-hover:text-blue-300 transition-colors">
                          Assistir →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
      </div>
    </>
  );
}
