import { tool } from '@openai/agents';
import { z } from 'zod';
import { calendar } from '@agent-sdk-comparison/lib';

export const listCalendars = tool({
  name: 'listCalendars',
  description: 'List all available calendars',
  parameters: z.object({}),
  async execute() {
    const calendars = await calendar.listCalendars();
    return JSON.stringify(calendars, null, 2);
  },
});

export const listEvents = tool({
  name: 'listEvents',
  description: 'List events from a calendar within a date range',
  parameters: z.object({
    calendarId: z.string().describe('The ID of the calendar to list events from'),
    fromDate: z.string().describe('Start date in ISO format (YYYY-MM-DD)'),
    toDate: z.string().describe('End date in ISO format (YYYY-MM-DD)'),
  }),
  async execute({ calendarId, fromDate, toDate }) {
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

    return JSON.stringify(formattedEvents, null, 2);
  },
});

export const scheduleEvent = tool({
  name: 'scheduleEvent',
  description: 'Schedule a new event on a calendar',
  parameters: z.object({
    calendarId: z.string().describe('The ID of the calendar to schedule on'),
    start: z.string().describe('Start time in ISO format'),
    duration: z.number().describe('Duration in minutes'),
    title: z.string().describe('Title of the event'),
    description: z.string().optional().nullable().describe('Optional description of the event'),
  }),
  async execute({ calendarId, start, duration, title, description }) {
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

      return JSON.stringify(result, null, 2);
    } catch (error) {
      const result = {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      };

      return JSON.stringify(result, null, 2);
    }
  },
});

export const calendarTools = [listCalendars, listEvents, scheduleEvent];
