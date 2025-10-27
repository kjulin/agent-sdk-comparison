import { Calendar, CalendarInfo, CalendarEvent } from './types';
import { mockCalendars, generateMockEvents } from './mock-data';

export class MockCalendar implements Calendar {
  private calendars: CalendarInfo[];
  public events: CalendarEvent[];
  private eventIdCounter: number;

  constructor() {
    this.calendars = [...mockCalendars];
    this.events = generateMockEvents();
    this.eventIdCounter = this.events.length + 1;
  }

  async listCalendars(): Promise<CalendarInfo[]> {
    return [...this.calendars];
  }

  async list(
    calendarId: string,
    fromDate: Date,
    toDate: Date
  ): Promise<CalendarEvent[]> {
    return this.events.filter(event => {
      return (
        event.calendarId === calendarId &&
        event.start >= fromDate &&
        event.start < toDate
      );
    });
  }

  async schedule(
    calendarId: string,
    start: Date,
    duration: number,
    title: string,
    description?: string
  ): Promise<CalendarEvent> {
    const calendar = this.calendars.find(cal => cal.id === calendarId);
    if (!calendar) {
      throw new Error(`Calendar with id ${calendarId} not found`);
    }

    const end = new Date(start.getTime() + duration * 60 * 1000);


    const newEvent: CalendarEvent = {
      id: `event-${this.eventIdCounter++}`,
      calendarId,
      title,
      description,
      start,
      end
    };

    this.events.push(newEvent);
    return { ...newEvent };
  }
}
