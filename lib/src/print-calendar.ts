import { Calendar, CalendarEvent } from './types';

export const printCalendar = async (calendar: Calendar) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // Calculate next Monday
  const currentDay = today.getDay();
  const daysUntilMonday = currentDay === 0 ? 1 : (8 - currentDay) % 7;
  const nextMonday = new Date(today.getTime() + daysUntilMonday * 24 * 60 * 60 * 1000);

  // Calculate the following Sunday (7 days from Monday)
  const followingSunday = new Date(nextMonday.getTime() + 7 * 24 * 60 * 60 * 1000);

  // Get all events from all calendars
  const calendars = await calendar.listCalendars();
  const allEvents: CalendarEvent[] = [];

  for (const cal of calendars) {
    const events = await calendar.list(cal.id, nextMonday, followingSunday);
    allEvents.push(...events);
  }

  // Create 7 days starting from next Monday
  const days: Date[] = [];
  for (let i = 0; i < 7; i++) {
    days.push(new Date(nextMonday.getTime() + i * 24 * 60 * 60 * 1000));
  }

  // Define time slots (8 AM to 7 PM)
  const startHour = 8;
  const endHour = 19;
  const timeSlots: string[] = [];

  for (let hour = startHour; hour <= endHour; hour++) {
    timeSlots.push(`${hour.toString().padStart(2, '0')}:00`);
  }

  // Column width
  const colWidth = 15;
  const timeColWidth = 7;

  // Print header
  console.log('\n📅 Calendar View - Next 7 Days');
  console.log('═'.repeat(timeColWidth + days.length * colWidth));

  // Print day headers
  let header = ' '.repeat(timeColWidth);
  for (const day of days) {
    const dayName = day.toLocaleDateString('en-US', { weekday: 'short' });
    const date = day.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' });
    const label = `${dayName} ${date}`;
    header += label.padEnd(colWidth);
  }
  console.log(header);
  console.log('─'.repeat(timeColWidth + days.length * colWidth));

  // Print grid
  for (const timeSlot of timeSlots) {
    const [hour] = timeSlot.split(':').map(Number);

    let line = timeSlot.padEnd(timeColWidth);

    for (const day of days) {
      const dayStart = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour, 0);
      const dayEnd = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour + 1, 0);

      // Find events that overlap with this time slot
      const eventsInSlot = allEvents.filter(event => {
        return event.start < dayEnd && event.end > dayStart &&
               event.start.toDateString() === day.toDateString();
      });

      if (eventsInSlot.length > 0) {
        // Show first event's title (truncated)
        const event = eventsInSlot[0];
        const title = event.title.substring(0, colWidth - 2);
        line += `│${title.padEnd(colWidth - 1)}`;
      } else {
        line += '│' + ' '.repeat(colWidth - 1);
      }
    }

    console.log(line);
  }

  console.log('═'.repeat(timeColWidth + days.length * colWidth));

  // Print legend
  console.log('\n📋 Legend:');
  const eventsByDay = new Map<string, CalendarEvent[]>();

  for (const day of days) {
    const dayEvents = allEvents.filter(e =>
      e.start.toDateString() === day.toDateString()
    ).sort((a, b) => a.start.getTime() - b.start.getTime());

    if (dayEvents.length > 0) {
      eventsByDay.set(day.toDateString(), dayEvents);
    }
  }

  for (const [dateStr, events] of eventsByDay) {
    const day = new Date(dateStr);
    const dayName = day.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    console.log(`\n${dayName}:`);

    for (const event of events) {
      const startTime = event.start.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const endTime = event.end.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });

      console.log(`  ${startTime}-${endTime} ${event.title}${event.description ? ' - ' + event.description : ''}`);
    }
  }

  console.log('\n');
}
