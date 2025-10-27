import { CalendarInfo, CalendarEvent } from './types';
import { next } from './time-helpers';

export const mockCalendars: CalendarInfo[] = [
  {
    id: 'work',
    name: 'Work Calendar',
    description: 'Professional work events and meetings'
  },
  {
    id: 'personal',
    name: 'Personal Calendar',
    description: 'Personal appointments and activities'
  }
];

export function generateMockEvents(): CalendarEvent[] {
  return [
    // Monday
    {
      id: 'event-1',
      calendarId: 'work',
      title: 'Team Standup',
      description: 'Daily team sync',
      ...next('mon', '09:00', '30min')
    },
    {
      id: 'event-2',
      calendarId: 'work',
      title: 'Code Review',
      description: 'Review PRs from last week',
      ...next('mon', '10:00', '1h')
    },
    {
      id: 'event-3',
      calendarId: 'personal',
      title: 'Lunch Break',
      ...next('mon', '12:00', '1h')
    },
    {
      id: 'event-4',
      calendarId: 'work',
      title: 'Client Meeting',
      description: 'Q4 review with client',
      ...next('mon', '14:00', '1h')
    },
    {
      id: 'event-5',
      calendarId: 'work',
      title: '1:1 with Manager',
      description: 'Weekly check-in',
      ...next('mon', '16:00', '30min')
    },

    // Tuesday
    {
      id: 'event-6',
      calendarId: 'work',
      title: 'Team Standup',
      description: 'Daily team sync',
      ...next('tue', '09:00', '30min')
    },
    {
      id: 'event-7',
      calendarId: 'personal',
      title: 'Dentist Appointment',
      ...next('tue', '10:00', '1h')
    },
    {
      id: 'event-8',
      calendarId: 'work',
      title: 'Architecture Review',
      description: 'Discuss new microservice design',
      ...next('tue', '13:00', '2h')
    },
    {
      id: 'event-9',
      calendarId: 'work',
      title: 'Tech Debt Discussion',
      ...next('tue', '15:30', '1h')
    },

    // Wednesday
    {
      id: 'event-10',
      calendarId: 'work',
      title: 'Team Standup',
      description: 'Daily team sync',
      ...next('wed', '09:00', '30min')
    },
    {
      id: 'event-11',
      calendarId: 'work',
      title: 'Product Demo',
      description: 'Demo new features to stakeholders',
      ...next('wed', '11:00', '1h')
    },
    {
      id: 'event-12',
      calendarId: 'work',
      title: 'Sprint Planning',
      description: 'Plan next sprint',
      ...next('wed', '13:00', '2h')
    },
    {
      id: 'event-13',
      calendarId: 'work',
      title: 'All Hands Meeting',
      ...next('wed', '16:00', '1h')
    },

    // Thursday
    {
      id: 'event-14',
      calendarId: 'work',
      title: 'Team Standup',
      description: 'Daily team sync',
      ...next('thu', '09:00', '30min')
    },
    {
      id: 'event-15',
      calendarId: 'work',
      title: 'Engineering Sync',
      description: 'Cross-team coordination',
      ...next('thu', '10:00', '1h')
    },
    {
      id: 'event-16',
      calendarId: 'personal',
      title: 'Lunch with Friend',
      ...next('thu', '12:30', '1h')
    },
    {
      id: 'event-17',
      calendarId: 'work',
      title: 'Bug Triage',
      description: 'Review and prioritize bugs',
      ...next('thu', '14:00', '1h')
    },
    {
      id: 'event-18',
      calendarId: 'personal',
      title: 'Gym Session',
      ...next('thu', '18:00', '1h')
    },

    // Friday
    {
      id: 'event-19',
      calendarId: 'work',
      title: 'Team Standup',
      description: 'Daily team sync',
      ...next('fri', '09:00', '30min')
    },
    {
      id: 'event-20',
      calendarId: 'work',
      title: 'Sprint Retro',
      description: 'Reflect on sprint',
      ...next('fri', '10:00', '1h')
    },
    {
      id: 'event-21',
      calendarId: 'work',
      title: 'Learning Session',
      description: 'Team learning: New tech stack',
      ...next('fri', '13:00', '2h')
    },
    {
      id: 'event-22',
      calendarId: 'personal',
      title: 'Happy Hour',
      ...next('fri', '17:00', '2h')
    }
  ];
}
