import { query } from '@anthropic-ai/claude-agent-sdk';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import {calendar, printCalendar} from '@agent-sdk-comparison/lib';
import { formatMessage } from './format-message.js';
import { calendarMcpServer } from './calendar-tools.js';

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

  try {
    const queryStream = query({
      prompt: userPrompt,
      options: {
        systemPrompt,
        mcpServers: {
          calendar: calendarMcpServer,
        },
        permissionMode: "bypassPermissions"
      },
    });

    for await (const message of queryStream) {
      formatMessage(message);
    }
  } catch (error) {
    console.error('Error running agent:', error);
    throw error;
  }

  console.log('\n=== Final Calendar ===\n');
  await printCalendar(calendar);
}

main().catch(console.error);
