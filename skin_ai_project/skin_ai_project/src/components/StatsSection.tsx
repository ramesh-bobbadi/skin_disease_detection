import { TrendingUp, Users, Award, Clock } from 'lucide-react';

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: '10,000+',
      label: 'Images Analyzed',
      color: 'from-blue-200 to-cyan-200'
    },
    {
      icon: Award,
      value: '87%',
      label: 'Average Accuracy',
      color: 'from-purple-200 to-pink-200'
    },
    {
      icon: Clock,
      value: '<3 sec',
      label: 'Analysis Time',
      color: 'from-green-200 to-emerald-200'
    },
    {
      icon: TrendingUp,
      value: '8+',
      label: 'Conditions Detected',
      color: 'from-orange-200 to-rose-200'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-purple-100 hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-4 shadow-sm`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl text-gray-800 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        );
      })}
    </div>
  );
}