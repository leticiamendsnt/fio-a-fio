import { z } from 'zod';

export const createQuestionSchema = z.object({
  text: z
    .string({ required_error: 'A dúvida é obrigatória.' })
    .trim()
    .min(10, 'A dúvida deve ter pelo menos 10 caracteres.')
    .max(500, 'A dúvida deve ter no máximo 500 caracteres.')
});

export const answerQuestionSchema = z.object({
  answer: z
    .string({ required_error: 'A resposta é obrigatória.' })
    .trim()
    .min(5, 'A resposta deve ter pelo menos 5 caracteres.')
    .max(500, 'A resposta deve ter no máximo 500 caracteres.')
});
