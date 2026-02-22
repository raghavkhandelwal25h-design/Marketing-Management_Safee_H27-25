'use server';
/**
 * @fileOverview A Genkit flow for extracting qualitative insights from research data.
 *
 * - extractQualitativeInsights - A function that analyzes qualitative research data to extract
 *   key themes, sentiment, and core insights about the ReadyBake brand extension.
 * - ExtractQualitativeInsightsInput - The input type for the extractQualitativeInsights function.
 * - ExtractQualitativeInsightsOutput - The return type for the extractQualitativeInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExtractQualitativeInsightsInputSchema = z.object({
  qualitativeData: z
    .string()
    .describe(
      'Raw qualitative research data, such as interview transcripts or open-ended survey responses, related to the ReadyBake brand extension.'
    ),
});
export type ExtractQualitativeInsightsInput = z.infer<
  typeof ExtractQualitativeInsightsInputSchema
>;

const ThematicFrequencySchema = z.object({
  theme: z.string().describe('The identified theme from the qualitative data.'),
  frequency: z
    .enum(['High', 'Medium', 'Low'])
    .describe('The perceived frequency or prominence of the theme in the data.'),
});

const OccasionVisualizationSchema = z.object({
  delivery: z
    .string()
    .describe('Description of occasions suitable for Domino\'s Delivery.'),
  readyBake: z
    .string()
    .describe('Description of occasions suitable for Domino\'s ReadyBake.'),
});

const ExtractQualitativeInsightsOutputSchema = z.object({
  thematicFrequencyChart: z
    .array(ThematicFrequencySchema)
    .describe(
      'A list of 3-5 key themes and their perceived frequency in the qualitative data.'
    ),
  coreInsightBox: z
    .string()
    .describe(
      'A concise, overarching core insight (a single sentence) derived from the qualitative data.'
    ),
  occasionVisualization: OccasionVisualizationSchema.describe(
    'A representation of occasion-based brand architecture, differentiating between Delivery and ReadyBake.'
  ),
});
export type ExtractQualitativeInsightsOutput = z.infer<
  typeof ExtractQualitativeInsightsOutputSchema
>;

export async function extractQualitativeInsights(
  input: ExtractQualitativeInsightsInput
): Promise<ExtractQualitativeInsightsOutput> {
  return extractQualitativeInsightsFlow(input);
}

const qualitativeInsightsPrompt = ai.definePrompt({
  name: 'qualitativeInsightsPrompt',
  input: { schema: ExtractQualitativeInsightsInputSchema },
  output: { schema: ExtractQualitativeInsightsOutputSchema },
  prompt: `You are an expert market researcher and MBA strategist. Analyze the provided qualitative research data to extract key themes, their frequency, a core insight, and information for an occasion-based brand architecture visual for the "ReadyBake" brand extension.\n\nQualitative Data:\n{{{qualitativeData}}}\n\nBased on the data, identify the following in JSON format:\n1.\t**Thematic Frequency Chart**: List 3-5 key themes and assign a frequency (High, Medium, Low) based on their prominence in the data. Focus on themes relevant to pizza consumption, convenience, quality, branding, and usage occasions.\n\tExample Themes: "Convenience Orientation", "Quality Skepticism", "Occasion Boundaries", "Value Perception", "Brand Trust Dynamics".\n2.\t**Core Insight Box**: Provide one concise, overarching core insight (a single sentence) that summarizes the most important finding related to the ReadyBake brand extension.\n3.\t**Occasion Visualization**: Describe the types of occasions for Domino's Delivery versus Domino's ReadyBake based on the data. For example, "Delivery = Celebration / Planned" and "ReadyBake = Backup / Unplanned".\n`,
});

const extractQualitativeInsightsFlow = ai.defineFlow(
  {
    name: 'extractQualitativeInsightsFlow',
    inputSchema: ExtractQualitativeInsightsInputSchema,
    outputSchema: ExtractQualitativeInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await qualitativeInsightsPrompt(input);
    return output!;
  }
);
