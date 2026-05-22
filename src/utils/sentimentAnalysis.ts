export interface SentimentResult {
  positive: number;
  negative: number;
  neutral: number;
  anxiety: number;
  excitement: number;
  keywords: string[];
  segments: SentimentSegment[];
  overall: 'positive' | 'negative' | 'neutral';
  overallScore: number;
}

export interface SentimentSegment {
  text: string;
  positive: number;
  negative: number;
  neutral: number;
  anxiety: number;
  excitement: number;
  dominant: 'positive' | 'negative' | 'neutral' | 'anxiety' | 'excitement';
}

const positiveWords = [
  '开心', '快乐', '高兴', '满意', '喜欢', '优秀', '出色', '棒', '好', '棒极了',
  '成功', '顺利', '愉快', '兴奋', '激动', '感恩', '感谢', '幸福', '满足', '自豪',
  '充实', '有趣', '精彩', '美好', '温暖', '和谐', '友善', '支持', '帮助', '鼓励',
  '进步', '成长', '收获', '学习', '提升', '改善', '突破', '成就', '梦想', '希望'
];

const negativeWords = [
  '难过', '伤心', '失望', '痛苦', '沮丧', '糟糕', '差', '失败', '困难', '艰难',
  '压力', '疲惫', '累', '辛苦', '烦恼', '担心', '害怕', '恐惧', '焦虑', '紧张',
  '不满', '生气', '愤怒', '悲伤', '孤独', '寂寞', '无聊', '枯燥', '乏味', '厌倦',
  '挫折', '阻碍', '问题', '麻烦', '错误', '失误', '遗憾', '后悔', '失落', '迷茫'
];

const anxietyWords = [
  '焦虑', '紧张', '担心', '害怕', '不安', '担忧', '发愁', '忧虑', '恐慌', '焦急',
  '忐忑', '心慌', '心急', '烦躁', '急躁', '不安', '纠结', '犹豫', '忐忑', '恐惧'
];

const excitementWords = [
  '兴奋', '激动', '期待', '渴望', '热情', '激情', '振奋', '鼓舞', '惊喜', '高兴',
  '期待', '盼望', '憧憬', '向往', '热爱', '着迷', '入迷', '兴致', '兴趣', '激情'
];

function countWords(text: string, words: string[]): number {
  let count = 0;
  words.forEach(word => {
    const regex = new RegExp(word, 'g');
    const matches = text.match(regex);
    if (matches) count += matches.length;
  });
  return count;
}

function extractKeywords(text: string): string[] {
  const allKeywords = [...positiveWords, ...negativeWords, ...anxietyWords, ...excitementWords];
  const found: string[] = [];
  allKeywords.forEach(word => {
    if (text.includes(word) && !found.includes(word)) {
      found.push(word);
    }
  });
  return found;
}

function analyzeSegment(text: string): SentimentSegment {
  const positiveCount = countWords(text, positiveWords);
  const negativeCount = countWords(text, negativeWords);
  const anxietyCount = countWords(text, anxietyWords);
  const excitementCount = countWords(text, excitementWords);

  const total = positiveCount + negativeCount + anxietyCount + excitementCount;
  let positive = 0, negative = 0, neutral = 0, anxiety = 0, excitement = 0;

  if (total === 0) {
    neutral = 1;
  } else {
    positive = positiveCount / total;
    negative = negativeCount / total;
    anxiety = anxietyCount / total;
    excitement = excitementCount / total;
    neutral = Math.max(0, 1 - (positive + negative + anxiety + excitement));
  }

  const scores = { positive, negative, neutral, anxiety, excitement };
  const dominant = Object.entries(scores).reduce((a, b) => 
    a[1] > b[1] ? a : b
  )[0] as 'positive' | 'negative' | 'neutral' | 'anxiety' | 'excitement';

  return {
    text,
    positive,
    negative,
    neutral,
    anxiety,
    excitement,
    dominant
  };
}

export function analyzeSentiment(text: string): SentimentResult {
  const sentences = text.split(/[。！？.!?\n]+/).filter(s => s.trim().length > 0);
  const segments = sentences.map(sentence => analyzeSegment(sentence.trim()));

  let totalPositive = 0, totalNegative = 0, totalNeutral = 0, totalAnxiety = 0, totalExcitement = 0;
  
  segments.forEach(segment => {
    totalPositive += segment.positive;
    totalNegative += segment.negative;
    totalNeutral += segment.neutral;
    totalAnxiety += segment.anxiety;
    totalExcitement += segment.excitement;
  });

  const segmentCount = segments.length || 1;
  const positive = totalPositive / segmentCount;
  const negative = totalNegative / segmentCount;
  const neutral = totalNeutral / segmentCount;
  const anxiety = totalAnxiety / segmentCount;
  const excitement = totalExcitement / segmentCount;

  const keywords = extractKeywords(text);

  const overallScore = positive - negative + excitement * 0.5 - anxiety * 0.5;
  let overall: 'positive' | 'negative' | 'neutral';
  if (overallScore > 0.1) {
    overall = 'positive';
  } else if (overallScore < -0.1) {
    overall = 'negative';
  } else {
    overall = 'neutral';
  }

  return {
    positive,
    negative,
    neutral,
    anxiety,
    excitement,
    keywords,
    segments,
    overall,
    overallScore
  };
}
