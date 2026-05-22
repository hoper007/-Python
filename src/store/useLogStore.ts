import { create } from 'zustand';
import { SentimentResult, analyzeSentiment } from '../utils/sentimentAnalysis';

export interface LogEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  studentName: string;
  sentiment?: SentimentResult;
}

interface LogStore {
  logs: LogEntry[];
  addLog: (log: Omit<LogEntry, 'id' | 'sentiment'>) => void;
  deleteLog: (id: string) => void;
  getLog: (id: string) => LogEntry | undefined;
  analyzeLog: (id: string) => void;
}

const sampleLogs: LogEntry[] = [
  {
    id: '1',
    title: '实习第一天',
    content: '今天是我实习的第一天，心情非常激动和紧张。早上很早就起床了，来到公司后，导师很友善地接待了我。虽然有些紧张，但总体感觉很开心，期待接下来的工作！',
    date: '2024-01-15',
    studentName: '张三',
    sentiment: undefined
  },
  {
    id: '2',
    title: '项目交付',
    content: '这周的项目终于完成了，感觉很有成就感。虽然过程中有一些困难，压力也很大，但看到成果的那一刻，所有的辛苦都值得了。同事们都很帮助我，非常感谢他们。',
    date: '2024-01-20',
    studentName: '张三',
    sentiment: undefined
  },
  {
    id: '3',
    title: '遇到挑战',
    content: '今天的任务比较困难，有些焦虑，担心自己做不好。代码写了又改，改了又写，总是有问题。感觉有点沮丧，希望明天能好起来。不过导师还是很耐心地指导我，这点让我很感动。',
    date: '2024-01-25',
    studentName: '张三',
    sentiment: undefined
  }
];

export const useLogStore = create<LogStore>((set, get) => ({
  logs: sampleLogs,
  addLog: (log) => set((state) => {
    const newLog: LogEntry = {
      ...log,
      id: Date.now().toString(),
    };
    return { logs: [...state.logs, newLog] };
  }),
  deleteLog: (id) => set((state) => ({
    logs: state.logs.filter(log => log.id !== id)
  })),
  getLog: (id) => get().logs.find(log => log.id === id),
  analyzeLog: (id) => set((state) => {
    const log = state.logs.find(l => l.id === id);
    if (!log) return state;
    
    const sentiment = analyzeSentiment(log.content);
    const updatedLogs = state.logs.map(l => 
      l.id === id ? { ...l, sentiment } : l
    );
    
    return { logs: updatedLogs };
  })
}));
