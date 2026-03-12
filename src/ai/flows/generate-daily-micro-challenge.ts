'use server';
/**
 * @fileOverview A Genkit flow that generates a new, unique daily micro-challenge.
 *
 * - generateDailyMicroChallenge - A function that handles the generation of a daily micro-challenge.
 * - GenerateDailyMicroChallengeInput - The input type for the generateDailyMicroChallenge function.
 * - GenerateDailyMicroChallengeOutput - The return type for the generateDailyMicroChallenge function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema - for now, no specific input needed as the LLM will generate a unique challenge based on its knowledge.
// If future iterations require personalization or specific challenge types, this schema can be extended.
const GenerateDailyMicroChallengeInputSchema = z.object({}).describe('Input schema for generating a daily micro-challenge.');
export type GenerateDailyMicroChallengeInput = z.infer<typeof GenerateDailyMicroChallengeInputSchema>;

// Output Schema
const GenerateDailyMicroChallengeOutputSchema = z.object({
  title: z.string().describe('The title of the micro-challenge.'),
  description: z.string().describe('The instructions or content of the micro-challenge.'),
  type: z.string().describe("The type of challenge (e.g., 'brain puzzle', 'riddle', 'quick task'). Should always be 'brain puzzle' for this application."),
  expectedAnswer: z.string().describe('The correct answer to the challenge, if applicable.'),
  difficulty: z.enum(['easy', 'medium', 'hard']).describe("The difficulty level of the challenge."),
  estimatedTimeSeconds: z.number().int().min(1).max(60).describe('The estimated time in seconds to complete the challenge. Must be 60 or less.'),
}).describe('Output schema for a daily micro-challenge.');
export type GenerateDailyMicroChallengeOutput = z.infer<typeof GenerateDailyMicroChallengeOutputSchema>;

// Wrapper function
export async function generateDailyMicroChallenge(input: GenerateDailyMicroChallengeInput): Promise<GenerateDailyMicroChallengeOutput> {
  return generateDailyMicroChallengeFlow(input);
}

// Prompt definition
const prompt = ai.definePrompt({
  name: 'generateDailyMicroChallengePrompt',
  input: { schema: GenerateDailyMicroChallengeInputSchema },
  output: { schema: GenerateDailyMicroChallengeOutputSchema },
  prompt: `You are an AI assistant tasked with generating unique daily micro-challenges for a mobile application called "DailySpark".
These challenges should be 'brain puzzles', solvable in less than 60 seconds.
Generate a new, unique micro-challenge that keeps the user's brain sharp.

Ensure the challenge is:
- A 'brain puzzle'.
- Solvable in 60 seconds or less.
- Unique and fresh, avoid repeating common or cliché puzzles.
- Engaging and concise.

Provide the challenge details in JSON format, including:
- 'title': A short, engaging title for the puzzle.
- 'description': The full text of the puzzle or instructions.
- 'type': This must always be 'brain puzzle'.
- 'expectedAnswer': The correct answer to the puzzle.
- 'difficulty': Choose from 'easy', 'medium', or 'hard'.
- 'estimatedTimeSeconds': The estimated time to solve in seconds, must be an integer between 1 and 60.

Example of a brain puzzle:
Title: What Has an Eye But Cannot See?
Description: I have an eye but cannot see. I am used to fix something. What am I?
Type: brain puzzle
ExpectedAnswer: A needle
Difficulty: easy
EstimatedTimeSeconds: 15

Now, generate a new unique daily micro-challenge.`,
});

// Flow definition
const generateDailyMicroChallengeFlow = ai.defineFlow(
  {
    name: 'generateDailyMicroChallengeFlow',
    inputSchema: GenerateDailyMicroChallengeInputSchema,
    outputSchema: GenerateDailyMicroChallengeOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate daily micro-challenge.');
    }
    return output;
  }
);
