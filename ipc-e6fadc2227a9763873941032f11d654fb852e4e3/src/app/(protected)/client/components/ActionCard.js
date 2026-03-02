import Link from 'next/link';

export default function ActionCard({ icon: Icon, label, href }) {
  return (
    <Link
      href={href}
      className="h-32 bg-white border border-blue-200 rounded-2xl p-6 flex items-center gap-5 shadow-sm hover:shadow-md transition-all group w-full text-left"
    >
      <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0 text-indigo-600 group-hover:bg-primary group-hover:text-white transition-colors">
        <Icon size={28} strokeWidth={2} />
      </div>
      <span className="text-gray-800 text-lg font-medium">{label}</span>
    </Link>
  );
}
