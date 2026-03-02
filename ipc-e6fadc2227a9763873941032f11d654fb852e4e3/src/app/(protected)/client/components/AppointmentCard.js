import { Calendar, Wrench } from 'lucide-react';

export default function AppointmentCard({ title, car, date, isLast }) {
  return (
    <div
      className={`flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-2xl ${!isLast ? 'mb-4' : ''}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
          <Wrench size={22} strokeWidth={2} />
        </div>
        <div className="flex flex-col">
          <span className="text-gray-800 font-semibold text-base">{title}</span>
          <span className="text-gray-500 text-sm">{car}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 text-gray-600 self-start mt-1">
        <Calendar size={16} />
        <span className="text-sm font-medium">{date}</span>
      </div>
    </div>
  );
}
