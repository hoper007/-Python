import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, BarChart3, PieChart, Calendar, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';
import { useLogStore } from '../store/useLogStore';

export default function Statistics() {
  const { logs, analyzeLog } = useLogStore();

  useEffect(() => {
    logs.forEach(log => {
      if (!log.sentiment) {
        analyzeLog(log.id);
      }
    });
  }, [logs, analyzeLog]);

  const analyzedLogs = logs.filter(log => log.sentiment);

  const trendData = analyzedLogs
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map(log => ({
      date: log.date,
      score: log.sentiment!.overallScore * 100,
      positive: log.sentiment!.positive * 100,
      negative: log.sentiment!.negative * 100,
    }));

  const sentimentDistribution = [
    { name: '积极', value: analyzedLogs.filter(l => l.sentiment?.overall === 'positive').length, color: '#10b981' },
    { name: '消极', value: analyzedLogs.filter(l => l.sentiment?.overall === 'negative').length, color: '#ef4444' },
    { name: '中性', value: analyzedLogs.filter(l => l.sentiment?.overall === 'neutral').length, color: '#6b7280' },
  ].filter(item => item.value > 0);

  const avgPositive = analyzedLogs.length > 0
    ? analyzedLogs.reduce((sum, l) => sum + (l.sentiment?.positive || 0), 0) / analyzedLogs.length
    : 0;
  const avgNegative = analyzedLogs.length > 0
    ? analyzedLogs.reduce((sum, l) => sum + (l.sentiment?.negative || 0), 0) / analyzedLogs.length
    : 0;
  const avgAnxiety = analyzedLogs.length > 0
    ? analyzedLogs.reduce((sum, l) => sum + (l.sentiment?.anxiety || 0), 0) / analyzedLogs.length
    : 0;
  const avgExcitement = analyzedLogs.length > 0
    ? analyzedLogs.reduce((sum, l) => sum + (l.sentiment?.excitement || 0), 0) / analyzedLogs.length
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            返回日志列表
          </Link>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-blue-600 bg-clip-text text-transparent mb-2">
            统计概览
          </h1>
          <p className="text-gray-600">查看学生实习情绪变化趋势和统计数据</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">总日志数</p>
                <p className="text-3xl font-bold text-gray-800">{logs.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-green-100 rounded-xl">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">平均积极度</p>
                <p className="text-3xl font-bold text-green-600">{(avgPositive * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">学生人数</p>
                <p className="text-3xl font-bold text-gray-800">
                  {new Set(logs.map(l => l.studentName)).size}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-yellow-100 rounded-xl">
                <BarChart3 className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">平均焦虑度</p>
                <p className="text-3xl font-bold text-yellow-600">{(avgAnxiety * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-6 w-6 text-orange-500" />
              <h2 className="text-xl font-semibold text-gray-800">情绪趋势</h2>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <YAxis domain={[-100, 100]} tick={{ fill: '#6b7280', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#f97316"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#f97316' }}
                    activeDot={{ r: 8 }}
                    name="情绪指数"
                  />
                  <Line
                    type="monotone"
                    dataKey="positive"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#10b981' }}
                    name="积极"
                  />
                  <Line
                    type="monotone"
                    dataKey="negative"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ r: 4, fill: '#ef4444' }}
                    name="消极"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="h-6 w-6 text-orange-500" />
              <h2 className="text-xl font-semibold text-gray-800">情绪分布</h2>
            </div>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={sentimentDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sentimentDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">平均情绪指标</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
              <p className="text-3xl font-bold text-green-600 mb-1">{(avgPositive * 100).toFixed(0)}%</p>
              <p className="text-sm text-gray-600">平均积极情绪</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-xl border border-red-200">
              <p className="text-3xl font-bold text-red-600 mb-1">{(avgNegative * 100).toFixed(0)}%</p>
              <p className="text-sm text-gray-600">平均消极情绪</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-200">
              <p className="text-3xl font-bold text-yellow-600 mb-1">{(avgAnxiety * 100).toFixed(0)}%</p>
              <p className="text-sm text-gray-600">平均焦虑情绪</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-200">
              <p className="text-3xl font-bold text-purple-600 mb-1">{(avgExcitement * 100).toFixed(0)}%</p>
              <p className="text-sm text-gray-600">平均兴奋情绪</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
