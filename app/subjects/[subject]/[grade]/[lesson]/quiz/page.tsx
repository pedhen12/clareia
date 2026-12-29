"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { CheckCircle2, XCircle, ArrowLeft, RotateCcw } from "lucide-react";
import { data } from "@/lib/data";
import { useQuizAttempts } from "@/hooks/useQuizAttempts";
import type { Subject } from "@/lib/types";
import { SUBJECT_INFO } from "@/lib/subject-meta";
import { lessonPath, subjectGradePath } from "@/lib/paths";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

export default function QuizPage() {
  const params = useParams();
  const subject = params.subject as string;
  const grade = decodeURIComponent(params.grade as string);
  const lessonId = params.lesson as string;
  const info = SUBJECT_INFO[subject as Subject];

  const { saveQuizAttempt } = useQuizAttempts();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<{ show: boolean; isCorrect: boolean } | null>(null);
  const [confirmedAnswers, setConfirmedAnswers] = useState<Set<number>>(new Set());
  const savedRef = useRef(false);

  const subjectData = data.find((d) => d.subject === subject && d.grade === grade);
  const lesson = subjectData?.lessons.find((l) => l.id === lessonId);
  const quizzes = subjectData?.quizzes.filter((q) => q.lessonId === lessonId) || [];

  useEffect(() => {
    if (showResults && lesson && quizzes.length > 0 && !savedRef.current) {
      savedRef.current = true;
      const points = score * 10;
      const quizId = `${subject}-${grade}-${lessonId}`;
      saveQuizAttempt(quizId, lesson.title, subject, grade, score, quizzes.length, points);
    }
  }, [showResults, score, lesson, quizzes.length, subject, grade, lessonId, saveQuizAttempt]);

  if (!lesson) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        <p className="text-slate-400">Aula não encontrada.</p>
        <Link href={subjectGradePath(subject, grade)} className="text-blue-400 hover:underline mt-4 inline-block">Voltar para a série</Link>
      </div>
    );
  }

  if (quizzes.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16">
        <p className="text-slate-400">Nenhum quiz disponível para esta aula.</p>
        <Link href={lessonPath(subject, grade, lessonId)} className="text-blue-400 hover:underline mt-4 inline-block">Voltar para a aula</Link>
      </div>
    );
  }

  const currentQuiz = quizzes[currentQuestionIndex];
  const isAnswered = selectedAnswers[currentQuestionIndex] !== undefined;
  const isConfirmed = confirmedAnswers.has(currentQuestionIndex);

  const handleAnswer = (answerIndex: number) => {
    if (isConfirmed) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleConfirmAnswer = () => {
    if (!isAnswered || isConfirmed) return;
    const selected = selectedAnswers[currentQuestionIndex];
    const isCorrect = selected === currentQuiz.correctAnswer;
    setFeedback({ show: true, isCorrect });
    setConfirmedAnswers((prev) => new Set([...prev, currentQuestionIndex]));
    if (isCorrect) setScore((s) => s + 1);

    window.setTimeout(() => {
      setFeedback(null);
      if (currentQuestionIndex < quizzes.length - 1) {
        setCurrentQuestionIndex((i) => i + 1);
      } else {
        setShowResults(true);
      }
    }, 1400);
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizzes.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setFeedback(null);
    } else {
      setShowResults(true);
    }
  };

  const restart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setShowResults(false);
    setScore(0);
    setConfirmedAnswers(new Set());
    setFeedback(null);
    savedRef.current = false;
  };

  const pct = Math.round((score / quizzes.length) * 100);

  return (
    <div className="min-h-screen bg-slate-950">
      <BreadcrumbNav
        items={[
          { label: "Home", href: "/" },
          { label: "Matérias", href: "/subjects" },
          { label: info?.name ?? subject, href: `/subjects/${subject}` },
          { label: grade, href: subjectGradePath(subject, grade) },
          { label: lesson.title, href: lessonPath(subject, grade, lessonId) },
          { label: "Quiz" },
        ]}
      />

      <div className="max-w-3xl mx-auto px-4 py-10">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300/80">Quiz</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white">{lesson.title}</h1>
          <p className="mt-2 text-slate-400">Responda as perguntas para ganhar pontos e fixar o conteúdo.</p>
        </div>

        {!showResults ? (
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="text-sm text-slate-400">Pergunta {currentQuestionIndex + 1} de {quizzes.length}</span>
              <span className="text-sm font-medium text-blue-300">{Math.round(((currentQuestionIndex + 1) / quizzes.length) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 mb-8">
              <div className="bg-blue-500 h-1.5 rounded-full transition-all duration-300" style={{ width: `${((currentQuestionIndex + 1) / quizzes.length) * 100}%` }} />
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6 leading-relaxed">{currentQuiz.question}</h2>

            <div className="space-y-3 mb-6">
              {currentQuiz.options.map((option, index) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === index;
                const isCorrectAnswer = index === currentQuiz.correctAnswer;
                const showCorrect = isConfirmed && isCorrectAnswer;
                const showIncorrect = isConfirmed && isSelected && !isCorrectAnswer;

                let cls = "border-white/[0.1] bg-white/[0.02] hover:bg-white/[0.05] hover:border-blue-400/40";
                if (isSelected && !isConfirmed) cls = "border-blue-500 bg-blue-500/10";
                if (showCorrect) cls = "border-emerald-500 bg-emerald-500/10";
                if (showIncorrect) cls = "border-red-500 bg-red-500/10";
                if (isConfirmed && !showCorrect && !showIncorrect) cls = "border-white/[0.06] bg-white/[0.01] opacity-60";

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={isConfirmed}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${cls} ${isConfirmed ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${showCorrect ? "bg-emerald-500 text-white" : showIncorrect ? "bg-red-500 text-white" : isSelected ? "bg-blue-500 text-white" : "bg-slate-800 text-slate-300 border border-white/[0.08]"}`}>
                        {showCorrect ? "✓" : showIncorrect ? "✕" : String.fromCharCode(65 + index)}
                      </span>
                      <span className={`text-base ${showCorrect ? "text-emerald-200" : showIncorrect ? "text-red-200" : "text-slate-100"}`}>{option}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {feedback?.show && (
              <div className={`p-4 rounded-xl mb-5 border ${feedback.isCorrect ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-200" : "bg-red-500/10 border-red-500/30 text-red-200"}`}>
                <p className="font-semibold mb-1">{feedback.isCorrect ? "Correto!" : "Resposta incorreta"}</p>
                <p className="text-sm opacity-90">{currentQuiz.explanation}</p>
              </div>
            )}

            {isConfirmed && !feedback?.show && (
              <div className="p-4 rounded-xl mb-5 border border-white/[0.08] bg-white/[0.03] text-slate-200">
                <p className="font-semibold mb-1">Explicação</p>
                <p className="text-sm text-slate-300">{currentQuiz.explanation}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              {!isConfirmed ? (
                <button onClick={handleConfirmAnswer} disabled={!isAnswered} className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition-colors">
                  Confirmar resposta
                </button>
              ) : (
                <button onClick={handleNext} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
                  {currentQuestionIndex === quizzes.length - 1 ? "Ver resultado" : "Próxima pergunta"}
                </button>
              )}
              <Link href={lessonPath(subject, grade, lessonId)} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/[0.1] text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar à aula
              </Link>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 text-center">
            <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${pct >= 60 ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`}>
              {pct >= 60 ? <CheckCircle2 className="h-8 w-8" aria-hidden="true" /> : <XCircle className="h-8 w-8" aria-hidden="true" />}
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2">Quiz concluído</h2>
            <p className="text-slate-400 mb-6">Você acertou {score} de {quizzes.length} perguntas.</p>

            <div className="inline-flex items-baseline gap-2 mb-2">
              <span className={`text-5xl font-bold ${pct >= 60 ? "text-emerald-400" : "text-amber-400"}`}>{pct}%</span>
            </div>
            <p className="text-blue-300 font-medium mb-8">+{score * 10} pontos</p>

            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-2xl font-bold text-white">{score}</p>
                <p className="text-xs text-slate-400 mt-1">Acertos</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-2xl font-bold text-white">{quizzes.length - score}</p>
                <p className="text-xs text-slate-400 mt-1">Erros</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-2xl font-bold text-white">{quizzes.length}</p>
                <p className="text-xs text-slate-400 mt-1">Total</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <button onClick={restart} className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-colors">
                <RotateCcw className="h-4 w-4" aria-hidden="true" /> Refazer quiz
              </button>
              <Link href={lessonPath(subject, grade, lessonId)} className="flex-1 inline-flex items-center justify-center gap-2 border border-white/[0.1] hover:bg-white/[0.04] text-slate-200 font-semibold py-3 rounded-xl transition-colors">
                Voltar à aula
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
