export interface CalendarInfo {
  id: string;
  name: string;
  description?: string;
}

export interface CalendarEvent {
  id: string;
  calendarId: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
}

export interface Calendar {
  listCalendars(): Promise<CalendarInfo[]>;

  list(
    calendarId: string,
    fromDate: Date,
    toDate: Date
  ): Promise<CalendarEvent[]>;

  schedule(
    calendarId: string,
    start: Date,
    duration: number,
    title: string,
    description?: string
  ): Promise<CalendarEvent>;
}
