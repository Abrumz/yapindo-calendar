'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Calendar from '@/component/organisms/Calendar';
import EventCard from '@/component/molecules/EventCard';
import EmptyState from '@/component/molecules/EmptyState';
import { Event } from '@/component/types/types';
import { getEventsForDate } from '@/component/utils/calendar-utils';

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());


  useEffect(() => {
    async function fetchEvents() {
      try {
        const response = await fetch('https://api.npoint.io/3ffc10b11b4dd82745be');
        const data = await response.json();
        setEvents(data);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const selectedEvents = getEventsForDate(events, selectedDate);

  const handleMonthYearChange = (year: number, month: number) => {
    setCurrentYear(year);
    setCurrentMonth(month);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading events...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">

      <div className="fixed z-0 pointer-events-none w-[40%] h-[80%] top-1/2 -left-[5%] -translate-y-1/2 opacity-100">
        <Image
          src="/images/rolling-stones-logo.svg"
          alt=""
          fill
          style={{ objectFit: 'contain', objectPosition: 'left center' }}
        />
      </div>
      <div className="fixed z-0 pointer-events-none w-[45%] h-[90%] top-0 right-0 opacity-100">
        <Image
          src="/images/blob-group.svg"
          alt=""
          fill
          style={{ objectFit: 'contain', objectPosition: 'right top' }}
        />
      </div>
      <div className="fixed z-0 pointer-events-none w-[30%] h-[40%] -bottom-[10%] left-1/2 -translate-x-1/2 opacity-100">
        <Image
          src="/images/headstock.webp"
          alt=""
          fill
          style={{ objectFit: 'contain', objectPosition: 'bottom center' }}
        />
      </div>


      <main className="relative z-10 max-w-[1200px] mx-auto px-5 py-10">

        <header className="text-center mb-10 pt-24">
          <h1 className="text-5xl font-black tracking-tighter mb-4 leading-[1.1] uppercase">
            THE <span className="text-primary">ROLLING STONES</span> EVENTS
          </h1>

          <p className="max-w-[800px] mx-auto text-sm leading-relaxed text-[#666]">
            Join us for an unforgettable journey through the history of rock 'n' roll with The Rolling Stones.
            Explore upcoming events, exclusive interviews, and behind-the-scenes content.
          </p>
        </header>


        <div className="bg-base rounded-[20px] shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden relative pb-10">

          <div className="relative flex items-center justify-center pt-6 px-8 mb-8">

            <div className="flex gap-2 absolute left-8 top-6 p-0">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]"></span>
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]"></span>
              <span className="w-3 h-3 rounded-full bg-[#27C93F]"></span>
            </div>

            <div className="bg-[#F5F7FA] text-center text-xs text-[#9CA3AF] lowercase rounded-[5px] w-[495px] h-[25px] flex items-center justify-center px-2 m-0">
              the rolling stones events {currentYear}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] px-[60px] items-start">

            <div className="flex flex-col gap-6">
              {selectedEvents.length > 0 ? (
                selectedEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))
              ) : (
                <EmptyState />
              )}
            </div>


            <div className="bg-transparent p-0 shadow-none font-calendar">
              <h2 className="text-xl font-extrabold mb-6 text-left">Pick a date and time</h2>
              <Calendar
                year={currentYear}
                month={currentMonth}
                selectedDate={selectedDate}
                events={events}
                onDateSelect={setSelectedDate}
                onMonthYearChange={handleMonthYearChange}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

