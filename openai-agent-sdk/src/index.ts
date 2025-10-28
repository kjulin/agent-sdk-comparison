import { Agent, run } from '@openai/agents';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { calendar, printCalendar } from '@agent-sdk-comparison/lib';
import { calendarTools } from './calendar-tools.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  // Load system prompt and user preferences
  const systemPrompt = readFileSync(
    join(__dirname, '../../system-prompt.md'),
    'utf-8'
  );
  const userPreferences = readFileSync(
    join(__dirname, '../../personal-preferences.md'),
    'utf-8'
  );

  console.log('Starting Focus Session Scheduler Agent...\n');
  console.log('=== System Prompt ===');
  console.log(systemPrompt);
  console.log('\n=== User Preferences ===');
  console.log(userPreferences);
  console.log('\n=== Agent Working ===\n');

  const userPrompt = `
Please schedule focused work sessions for me for the upcoming week.
Today is: ${new Date().toDateString()}.
Next Monday is: ${new Date(new Date().setDate(new Date().getDate() + ((8 - new Date().getDay()) % 7))).toDateString()}.

Here are my preferences for focused work sessions:
${userPreferences}
`;

  const model = "gpt-4.1";

  const agent = new Agent({
    name: 'Focus Session Scheduler',
    instructions: systemPrompt,
    tools: calendarTools,
    model
  });

  try {
    const startTime = Date.now();

    const result = await run(agent, userPrompt, {
      stream: true,
    });

    // Stream text output
    result
      .toTextStream({
        compatibleWithNodeStreams: true,
      })
      .pipe(process.stdout);

    await result.completed;

    const endTime = Date.now();
    const durationMs = endTime - startTime;

    console.log('\n\n=== Agent Complete ===\n');

    console.log(`Model: ${model}`);
    console.log(`Turns: ${result.currentTurn}`);
    console.log(`Duration: ${(durationMs / 1000).toFixed(2)}s`);

    // Calculate total usage from raw responses
    const totalUsage = result.rawResponses.reduce((acc, response) => {
      if (response.usage) {
        return {
          inputTokens: acc.inputTokens + (response.usage.inputTokens || 0),
          outputTokens: acc.outputTokens + (response.usage.outputTokens || 0),
          totalTokens: acc.totalTokens + (response.usage.totalTokens || 0),
        };
      }
      return acc;
    }, { inputTokens: 0, outputTokens: 0, totalTokens: 0 });

    console.log(`Tokens: ${totalUsage.totalTokens} (${totalUsage.inputTokens} input + ${totalUsage.outputTokens} output)`);

    // Calculate cost (GPT-4.1 pricing as of Oct 2025)
    // Input: $3.00 / 1M tokens, Output: $12.00 / 1M tokens
    const inputCost = (totalUsage.inputTokens / 1_000_000) * 3.00;
    const outputCost = (totalUsage.outputTokens / 1_000_000) * 12.00;
    const totalCost = inputCost + outputCost;

    console.log(`Cost (estimate): $${totalCost.toFixed(4)}`);

    console.log('\n=== Final Calendar ===\n');
    await printCalendar(calendar);
  } catch (error) {
    console.error('Error running agent:', error);
    throw error;
  }
}

main().catch(console.error);
