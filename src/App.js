import { useEffect, useMemo, useState } from 'react';
import './styles/App.css';
import logo from './ireply-logo.png';
import Sidebar from './components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import TimeCard from './components/TimeCard';
import AnnouncementCard from './components/AnnouncementCard';
import BreakCard from './components/BreakCard';
import ShiftCard from './components/ShiftCard';
import CalendarCard from './components/CalendarCard';
import HolidayCard from './components/HolidayCard';
import SummaryCard from './components/SummaryCard';
import MemberStatusCard from './components/MemberStatusCard';

function App() {
  const [now, setNow] = useState(new Date());
  const [autoTimeOut, setAutoTimeOut] = useState(false);
  const [timeInStart, setTimeInStart] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const announcements = [
    { title: 'Team meeting in Room A', meta: 'Today • 3:00 PM', type: 'Meeting' },
    { title: 'Payroll cutoff this Friday', meta: 'Friday • 5:00 PM', type: 'Reminder' },
    { title: 'System maintenance window', meta: 'Saturday • 10:00 PM', type: 'System' },
  ];

  const holidayBirthdayItems = [
    { label: 'Independence Day', date: 'June 12', kind: 'Holiday' },
    { label: 'Christmas Day', date: 'December 25', kind: 'Holiday' },
    { label: 'Maria Lopez', date: 'March 15', kind: 'Birthday' },
    { label: 'John Carter', date: 'March 28', kind: 'Birthday' },
  ];

  const memberStatuses = [
    { name: 'Alex Rivera', status: 'Absent' },
    { name: 'Jamie Lee', status: 'Present' },
    { name: 'Chris Cruz', status: 'Taking Break' },
  ];

  const memberRequests = [
    { name: 'Kim Santos', request: 'Requesting OT' },
  ];

  const headerTime = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const liveClockTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  const headerDate = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const elapsedSeconds = timeInStart ? Math.floor((now.getTime() - timeInStart.getTime()) / 1000) : 0;
  const hours = String(Math.floor(elapsedSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((elapsedSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(elapsedSeconds % 60).padStart(2, '0');
  const timerDisplay = `${hours}:${minutes}:${seconds}`;
  const liveCounterTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const counterDisplay = timeInStart ? timerDisplay : liveCounterTime;
  const timeInputDisplay = timeInStart
    ? `Started: ${timeInStart.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}`
    : liveClockTime;

  const calendarData = useMemo(() => {
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
    const cells = [];

    for (let day = firstDay - 1; day >= 0; day -= 1) {
      cells.push({ day: daysInPrevMonth - day, muted: true });
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const isToday =
        day === now.getDate() &&
        currentMonth === new Date().getMonth() &&
        currentYear === new Date().getFullYear();
      cells.push({ day, muted: false, isToday });
    }

    while (cells.length < 42) {
      const day = cells.length - (firstDay + daysInMonth) + 1;
      cells.push({ day, muted: true });
    }

    return {
      monthLabel: now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      weekDays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      cells,
    };
  }, [now]);

  const totalHours = (elapsedSeconds / 3600).toFixed(1);

  const getStatusDotClass = (status) => {
    if (status === 'Absent') return 'dot red';
    if (status === 'Present') return 'dot green';
    return 'dot black';
  };

  return (
    <div className="app-shell">
      <Sidebar logo={logo} />

      <main className="content">
        <DashboardHeader headerTime={headerTime} headerDate={headerDate} />

        <section className="dashboard-grid">
          <TimeCard
            autoTimeOut={autoTimeOut}
            setAutoTimeOut={setAutoTimeOut}
            timeInputDisplay={timeInputDisplay}
            counterDisplay={counterDisplay}
            timeInStart={timeInStart}
            onToggleTimeIn={() => setTimeInStart((prev) => (prev ? null : new Date()))}
          />
          <AnnouncementCard announcements={announcements} />
          <BreakCard />
          <ShiftCard />
          <CalendarCard calendarData={calendarData} />
          <HolidayCard holidayBirthdayItems={holidayBirthdayItems} />
          <SummaryCard timeInStart={timeInStart} totalHours={totalHours} />
          <MemberStatusCard
            memberStatuses={memberStatuses}
            memberRequests={memberRequests}
            getStatusDotClass={getStatusDotClass}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
