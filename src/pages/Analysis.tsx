import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, Zap, AlertCircle, Smile, Frown, Meh, Tag } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useLogStore } from '../store/useLogStore';

export default function Analysis() {
  const { id } = useParams<{ id: string }>();
  const { logs, analyzeLog, getLog } = useLogStore();
  const log = getLog(id || '');

  useEffect(() => {
    if (id && log && !log.sentiment) {
      analyzeLog(id);
    }
  }, [id, log, analyzeLog]);

  if (!log) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">日志不存在</p>
          <Link to="/" className="text-orange-500 hover:text-orange-600">返回首页</Link>
        </div>
      </div>
    );
  }

  const sentiment = log.sentiment;

  const radarData = sentiment ? [
    { subject: '积极', A: sentiment.positive * 100, fullMark: 100 },
    { subject: '消极', A: sentiment.negative * 100, fullMark: 100 },
    { subject: '中性', A: sentiment.neutral * 100, fullMark: 100 },
    { subject: '焦虑', A: sentiment.anxiety * 100, fullMark: 100 },
    { subject: '兴奋', A: sentiment.excitement * 100, fullMark: 100 },
  ] : [];

  const getSentimentColor = (dominant: string) => {
    switch (dominant) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-300';
      case 'negative': return 'bg-red-100 text-red-800 border-red-300';
      case 'anxiety': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'excitement': return 'bg-purple-100 text-purple-800 border-purple-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getSentimentLabel = (dominant: string) => {
    switch (dominant) {
      case 'positive': return '积极';
      case 'negative': return '消极';
      case 'anxiety': return '焦虑';
      case 'excitement': return '兴奋';
      default: return '中性';
    }
  };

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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{log.title}</h1>
          <p className="text-gray-500">{log.studentName} · {log.date}</p>
        </div>

        {sentiment ? (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart3 className="h-6 w-6 text-orange-500" />
                  <h2 className="text-xl font-semibold text-gray-800">情绪概览</h2>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-green-50 rounded-xl border border-green-200">
                    <Smile className="h-8 w-8 text-green-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-green-600">{(sentiment.positive * 100).toFixed(0)}%</p>
                    <p className="text-sm text-gray-600">积极</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-xl border border-red-200">
                    <Frown className="h-8 w-8 text-red-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-red-600">{(sentiment.negative * 100).toFixed(0)}%</p>
                    <p className="text-sm text-gray-600">消极</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <Meh className="h-8 w-8 text-gray-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-600">{(sentiment.neutral * 100).toFixed(0)}%</p>
                    <p className="text-sm text-gray-600">中性</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                    <AlertCircle className="h-6 w-6 text-yellow-500 mx-auto mb-1" />
                    <p className="text-xl font-bold text-yellow-600">{(sentiment.anxiety * 100).toFixed(0)}%</p>
                    <p className="text-xs text-gray-600">焦虑</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-200">
                    <Zap className="h-6 w-6 text-purple-500 mx-auto mb-1" />
                    <p className="text-xl font-bold text-purple-600">{(sentiment.excitement * 100).toFixed(0)}%</p>
                    <p className="text-xs text-gray-600">兴奋</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#e5e7eb" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="情绪值"
                        dataKey="A"
                        stroke="#f97316"
                        fill="#f97316"
                        fillOpacity={0.6}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {sentiment.keywords.length > 0 && (
                <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <Tag className="h-5 w-5 text-orange-500" />
                    <h3 className="text-lg font-semibold text-gray-800">情绪关键词</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {sentiment.keywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">细粒度情绪分析</h2>
              
              <div className="space-y-4">
                {sentiment.segments.map((segment, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl border ${getSentimentColor(segment.dominant)}`}
                  >
                    <p className="mb-2">{segment.text}。</p>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="px-2 py-0.5 bg-green-200 text-green-700 rounded">
                        积极: {(segment.positive * 100).toFixed(0)}%
                      </span>
                      <span className="px-2 py-0.5 bg-red-200 text-red-700 rounded">
                        消极: {(segment.negative * 100).toFixed(0)}%
                      </span>
                      <span className="px-2 py-0.5 bg-yellow-200 text-yellow-700 rounded">
                        焦虑: {(segment.anxiety * 100).toFixed(0)}%
                      </span>
                      <span className="px-2 py-0.5 bg-purple-200 text-purple-700 rounded">
                        兴奋: {(segment.excitement * 100).toFixed(0)}%
                      </span>
                      <span className="ml-auto px-2 py-0.5 bg-white/50 rounded font-medium">
                        主导: {getSentimentLabel(segment.dominant)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500">正在分析...</p>
          </div>
        )}
      </div>
    </div>
  );
}
