import { simulateLoading } from '@/app/utils/simulation';

type StatCardProps = {
  label: string;
  value: number | string;
  className?: string;
  time?: number;
};

export default async function StatCard({
  label,
  value,
  className = '',
  time = 2,
}: StatCardProps) {
  await simulateLoading(time);
  return (
    <div className={`bg-white rounded-2xl p-4 ${className}`}>
      <h3 className="text-gray-500">{label}</h3>
      <h2 className="text-center font-medium text-3xl">{value}</h2>
    </div>
  );
}
