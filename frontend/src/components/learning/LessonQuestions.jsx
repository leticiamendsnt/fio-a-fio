import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MessageCircleQuestion, Pencil } from 'lucide-react';
import { getLessonQuestions, createLessonQuestion, answerQuestion } from '../../services/api';
import { Button } from '../ui/Button';

const questionSchema = z.object({
  text: z
    .string()
    .trim()
    .min(10, 'A dúvida deve ter pelo menos 10 caracteres.')
    .max(500, 'A dúvida deve ter no máximo 500 caracteres.'),
});

const answerSchema = z.object({
  answer: z
    .string()
    .trim()
    .min(5, 'A resposta deve ter pelo menos 5 caracteres.')
    .max(500, 'A resposta deve ter no máximo 500 caracteres.'),
});

const AnswerForm = ({ question, lessonId, isEditing = false, onDone }) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(answerSchema),
    defaultValues: { answer: isEditing ? question.answer ?? '' : '' },
  });

  const mutation = useMutation({
    mutationFn: (data) => answerQuestion(question.id, data),
    onSuccess: async () => {
      if (!isEditing) reset();
      await queryClient.invalidateQueries({ queryKey: ['lessonQuestions', lessonId] });
      onDone?.();
    },
  });

  return (
    <form onSubmit={handleSubmit((data) => mutation.mutate(data))} className="mt-2 space-y-1 pl-2" noValidate>
      <label htmlFor={`answer-${question.id}`} className="sr-only">Resposta</label>
      <textarea
        id={`answer-${question.id}`}
        rows={2}
        placeholder="Escreva sua resposta…"
        className="w-full rounded-xl border border-[#E8CCD4] p-2 text-xs"
        {...register('answer')}
      />
      {errors.answer && <p role="alert" className="text-xs text-rose-600">{errors.answer.message}</p>}
      {mutation.isError && <p role="alert" className="text-xs text-rose-600">{mutation.error.message}</p>}
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={mutation.isPending} className="text-xs">
          {mutation.isPending ? 'Enviando…' : isEditing ? 'Salvar resposta' : 'Responder'}
        </Button>
        {isEditing && (
          <Button type="button" size="sm" variant="outline" onClick={onDone} disabled={mutation.isPending} className="text-xs">
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
};

const QuestionItem = ({ question: q, lessonId, isOwner }) => {
  const [isEditing, setIsEditing] = React.useState(false);

  return (
    <li className="p-3.5 bg-[#F8E9ED]/40 rounded-2xl border border-[#E8CCD4] space-y-1.5">
      <p className="text-xs font-bold text-[#251D20]">{q.userName}</p>
      <p className="text-xs text-[#715B62]">{q.text}</p>
      {q.answer && !isEditing ? (
        <div className="text-xs text-[#251D20] bg-white rounded-xl p-2 border border-[#E8CCD4]">
          <p>
            <span className="font-bold text-[#B94F70]">Resposta: </span>
            {q.answer}
          </p>
          {isOwner && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="mt-1 inline-flex items-center gap-1 font-bold text-[#B94F70] hover:underline"
            >
              <Pencil size={12} aria-hidden="true" />
              Editar resposta
            </button>
          )}
        </div>
      ) : (
        isOwner && (
          <AnswerForm
            question={q}
            lessonId={lessonId}
            isEditing={isEditing}
            onDone={() => setIsEditing(false)}
          />
        )
      )}
    </li>
  );
};

export const LessonQuestions = ({ lessonId, isOwner, isLoggedIn }) => {
  const queryClient = useQueryClient();
  const { data: questions = [], isLoading, isError } = useQuery({
    queryKey: ['lessonQuestions', lessonId],
    queryFn: () => getLessonQuestions(lessonId),
    enabled: Boolean(lessonId),
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(questionSchema),
    defaultValues: { text: '' },
  });

  const askMutation = useMutation({
    mutationFn: (data) => createLessonQuestion(lessonId, data),
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ['lessonQuestions', lessonId] });
    },
  });

  return (
    <section className="space-y-4 pt-4 border-t border-[#E8CCD4]/60" aria-labelledby="duvidas-title">
      <h3 id="duvidas-title" className="font-bold text-sm text-[#251D20] uppercase tracking-wider flex items-center gap-2">
        <MessageCircleQuestion size={16} className="text-[#B94F70]" />
        Dúvidas ({questions.length})
      </h3>

      {isLoggedIn ? (
        <form onSubmit={handleSubmit((data) => askMutation.mutate(data))} className="space-y-1" noValidate>
          <label htmlFor="question-text" className="text-xs font-bold text-[#251D20]">Envie sua dúvida</label>
          <textarea
            id="question-text"
            rows={3}
            placeholder="Escreva sua dúvida para a professora…"
            className="w-full rounded-xl border border-[#E8CCD4] p-3 text-sm"
            {...register('text')}
          />
          {errors.text && <p role="alert" className="text-xs text-rose-600">{errors.text.message}</p>}
          {askMutation.isError && <p role="alert" className="text-xs text-rose-600">{askMutation.error.message}</p>}
          <Button type="submit" size="sm" disabled={askMutation.isPending} className="text-xs">
            {askMutation.isPending ? 'Enviando…' : 'Enviar dúvida'}
          </Button>
        </form>
      ) : (
        <p className="text-xs text-[#715B62]">
          <Link to={`/login?redirect=/videoaulas/${lessonId}`} className="font-bold text-[#B94F70] hover:underline">
            Entre na sua conta
          </Link>{' '}
          para enviar uma dúvida.
        </p>
      )}

      {isLoading && <p role="status" className="text-xs text-[#715B62]">Carregando dúvidas…</p>}
      {isError && <p role="alert" className="text-xs text-rose-600">Não foi possível carregar as dúvidas.</p>}
      {!isLoading && !isError && questions.length === 0 && (
        <p className="text-xs text-[#715B62] italic">Nenhuma dúvida ainda.</p>
      )}

      <ul className="space-y-3">
        {questions.map((q) => (
          <QuestionItem key={q.id} question={q} lessonId={lessonId} isOwner={isOwner} />
        ))}
      </ul>
    </section>
  );
};
