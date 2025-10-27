import { tool, createSdkMcpServer } from '@anthropic-ai/claude-agent-sdk';
import { z } from 'zod';
import { calendar } from '@agent-sdk-comparison/lib';

const listCalendars = tool(
  'listCalendars',
  'List all available calendars',
  {},
  async () => {
    const calendars = await calendar.listCalendars();
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(calendars, null, 2),
        },
      ],
    };
  }
);

const listEvents = tool(
  'listEvents',
  'List events from a calendar within a date range',
  {
    calendarId: z.string().describe('The ID of the calendar to list events from'),
    fromDate: z.string().describe('Start date in ISO format (YYYY-MM-DD)'),
    toDate: z.string().describe('End date in ISO format (YYYY-MM-DD)'),
  },
  async (args) => {
    const { calendarId, fromDate, toDate } = args;
    const from = new Date(fromDate);
    const to = new Date(toDate);
    const events = await calendar.list(calendarId, from, to);

    const formattedEvents = events.map((event) => ({
      id: event.id,
      calendarId: event.calendarId,
      title: event.title,
      description: event.description,
      start: event.start.toISOString(),
      end: event.end.toISOString(),
    }));

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(formattedEvents, null, 2),
        },
      ],
    };
  }
);

const scheduleEvent = tool(
  'scheduleEvent',
  'Schedule a new event on a calendar',
  {
    calendarId: z.string().describe('The ID of the calendar to schedule on'),
    start: z.string().describe('Start time in ISO format'),
    duration: z.number().describe('Duration in minutes'),
    title: z.string().describe('Title of the event'),
    description: z.string().optional().describe('Optional description of the event'),
  },
  async (args) => {
    const { calendarId, start, duration, title, description } = args;

    try {
      const startDate = new Date(start);
      const event = await calendar.schedule(
        calendarId,
        startDate,
        duration,
        title,
        description
      );

      const result = {
        success: true,
        event: {
          id: event.id,
          calendarId: event.calendarId,
          title: event.title,
          description: event.description,
          start: event.start.toISOString(),
          end: event.end.toISOString(),
        },
      };

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    } catch (error) {
      const result = {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }
  }
);

export const calendarMcpServer = createSdkMcpServer({
  name: 'calendar',
  version: '1.0.0',
  tools: [listCalendars, listEvents, scheduleEvent],
});
