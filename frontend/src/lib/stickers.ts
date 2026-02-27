export interface StickerDef {
  id: string;
  name: string;
  emoji: string;
  category: string;
}

export const STICKER_CATEGORIES = ['Subjects', 'Achievements', 'Moods', 'Seasonal', 'Decorative', 'Study', 'Food', 'Animals'];

export const ALL_STICKERS: StickerDef[] = [
  // Subjects
  { id: 'math', name: 'Math', emoji: '📐', category: 'Subjects' },
  { id: 'science', name: 'Science', emoji: '🔬', category: 'Subjects' },
  { id: 'english', name: 'English', emoji: '📖', category: 'Subjects' },
  { id: 'history', name: 'History', emoji: '🏛️', category: 'Subjects' },
  { id: 'geography', name: 'Geography', emoji: '🌍', category: 'Subjects' },
  { id: 'physics', name: 'Physics', emoji: '⚛️', category: 'Subjects' },
  { id: 'chemistry', name: 'Chemistry', emoji: '🧪', category: 'Subjects' },
  { id: 'biology', name: 'Biology', emoji: '🧬', category: 'Subjects' },
  { id: 'computer', name: 'Computer', emoji: '💻', category: 'Subjects' },
  { id: 'art', name: 'Art', emoji: '🎨', category: 'Subjects' },
  { id: 'music', name: 'Music', emoji: '🎵', category: 'Subjects' },
  { id: 'pe', name: 'P.E.', emoji: '⚽', category: 'Subjects' },

  // Achievements
  { id: 'star', name: 'Star', emoji: '⭐', category: 'Achievements' },
  { id: 'trophy', name: 'Trophy', emoji: '🏆', category: 'Achievements' },
  { id: 'medal', name: 'Medal', emoji: '🥇', category: 'Achievements' },
  { id: 'fire', name: 'On Fire', emoji: '🔥', category: 'Achievements' },
  { id: 'rocket', name: 'Rocket', emoji: '🚀', category: 'Achievements' },
  { id: 'crown', name: 'Crown', emoji: '👑', category: 'Achievements' },
  { id: 'diamond', name: 'Diamond', emoji: '💎', category: 'Achievements' },
  { id: 'lightning', name: 'Lightning', emoji: '⚡', category: 'Achievements' },
  { id: 'check', name: 'Done!', emoji: '✅', category: 'Achievements' },
  { id: 'hundred', name: '100%', emoji: '💯', category: 'Achievements' },
  { id: 'clap', name: 'Clap', emoji: '👏', category: 'Achievements' },
  { id: 'muscle', name: 'Strong', emoji: '💪', category: 'Achievements' },

  // Moods
  { id: 'happy', name: 'Happy', emoji: '😊', category: 'Moods' },
  { id: 'excited', name: 'Excited', emoji: '🤩', category: 'Moods' },
  { id: 'focused', name: 'Focused', emoji: '🧐', category: 'Moods' },
  { id: 'tired', name: 'Tired', emoji: '😴', category: 'Moods' },
  { id: 'stressed', name: 'Stressed', emoji: '😰', category: 'Moods' },
  { id: 'cool', name: 'Cool', emoji: '😎', category: 'Moods' },
  { id: 'love', name: 'Love', emoji: '🥰', category: 'Moods' },
  { id: 'think', name: 'Thinking', emoji: '🤔', category: 'Moods' },
  { id: 'party', name: 'Party', emoji: '🥳', category: 'Moods' },
  { id: 'sad', name: 'Sad', emoji: '😢', category: 'Moods' },
  { id: 'angry', name: 'Angry', emoji: '😤', category: 'Moods' },
  { id: 'nervous', name: 'Nervous', emoji: '😬', category: 'Moods' },

  // Seasonal
  { id: 'spring', name: 'Spring', emoji: '🌸', category: 'Seasonal' },
  { id: 'summer', name: 'Summer', emoji: '☀️', category: 'Seasonal' },
  { id: 'autumn', name: 'Autumn', emoji: '🍂', category: 'Seasonal' },
  { id: 'winter', name: 'Winter', emoji: '❄️', category: 'Seasonal' },
  { id: 'rain', name: 'Rain', emoji: '🌧️', category: 'Seasonal' },
  { id: 'rainbow', name: 'Rainbow', emoji: '🌈', category: 'Seasonal' },
  { id: 'snowflake', name: 'Snowflake', emoji: '🌨️', category: 'Seasonal' },
  { id: 'leaf', name: 'Leaf', emoji: '🍃', category: 'Seasonal' },
  { id: 'flower', name: 'Flower', emoji: '🌺', category: 'Seasonal' },
  { id: 'moon', name: 'Moon', emoji: '🌙', category: 'Seasonal' },
  { id: 'sun', name: 'Sun', emoji: '🌞', category: 'Seasonal' },
  { id: 'cloud', name: 'Cloud', emoji: '⛅', category: 'Seasonal' },

  // Decorative
  { id: 'heart', name: 'Heart', emoji: '❤️', category: 'Decorative' },
  { id: 'sparkle', name: 'Sparkle', emoji: '✨', category: 'Decorative' },
  { id: 'balloon', name: 'Balloon', emoji: '🎈', category: 'Decorative' },
  { id: 'gift', name: 'Gift', emoji: '🎁', category: 'Decorative' },
  { id: 'ribbon', name: 'Ribbon', emoji: '🎀', category: 'Decorative' },
  { id: 'confetti', name: 'Confetti', emoji: '🎉', category: 'Decorative' },
  { id: 'butterfly', name: 'Butterfly', emoji: '🦋', category: 'Decorative' },
  { id: 'gem', name: 'Gem', emoji: '💠', category: 'Decorative' },
  { id: 'clover', name: 'Clover', emoji: '🍀', category: 'Decorative' },
  { id: 'bow', name: 'Bow', emoji: '🎗️', category: 'Decorative' },
  { id: 'note', name: 'Note', emoji: '🎶', category: 'Decorative' },
  { id: 'magic', name: 'Magic', emoji: '🪄', category: 'Decorative' },

  // Study
  { id: 'pencil', name: 'Pencil', emoji: '✏️', category: 'Study' },
  { id: 'book', name: 'Book', emoji: '📚', category: 'Study' },
  { id: 'notebook', name: 'Notebook', emoji: '📓', category: 'Study' },
  { id: 'ruler', name: 'Ruler', emoji: '📏', category: 'Study' },
  { id: 'calculator', name: 'Calculator', emoji: '🧮', category: 'Study' },
  { id: 'microscope', name: 'Microscope', emoji: '🔭', category: 'Study' },
  { id: 'lightbulb', name: 'Idea', emoji: '💡', category: 'Study' },
  { id: 'clock', name: 'Clock', emoji: '⏰', category: 'Study' },
  { id: 'calendar', name: 'Calendar', emoji: '📅', category: 'Study' },
  { id: 'pin', name: 'Pin', emoji: '📌', category: 'Study' },
  { id: 'glasses', name: 'Glasses', emoji: '👓', category: 'Study' },
  { id: 'brain', name: 'Brain', emoji: '🧠', category: 'Study' },

  // Food
  { id: 'pizza', name: 'Pizza', emoji: '🍕', category: 'Food' },
  { id: 'cake', name: 'Cake', emoji: '🎂', category: 'Food' },
  { id: 'coffee', name: 'Coffee', emoji: '☕', category: 'Food' },
  { id: 'icecream', name: 'Ice Cream', emoji: '🍦', category: 'Food' },
  { id: 'donut', name: 'Donut', emoji: '🍩', category: 'Food' },
  { id: 'cookie', name: 'Cookie', emoji: '🍪', category: 'Food' },
  { id: 'apple', name: 'Apple', emoji: '🍎', category: 'Food' },
  { id: 'strawberry', name: 'Strawberry', emoji: '🍓', category: 'Food' },
  { id: 'watermelon', name: 'Watermelon', emoji: '🍉', category: 'Food' },
  { id: 'boba', name: 'Boba', emoji: '🧋', category: 'Food' },
  { id: 'ramen', name: 'Ramen', emoji: '🍜', category: 'Food' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣', category: 'Food' },

  // Animals
  { id: 'cat', name: 'Cat', emoji: '🐱', category: 'Animals' },
  { id: 'dog', name: 'Dog', emoji: '🐶', category: 'Animals' },
  { id: 'bunny', name: 'Bunny', emoji: '🐰', category: 'Animals' },
  { id: 'bear', name: 'Bear', emoji: '🐻', category: 'Animals' },
  { id: 'panda', name: 'Panda', emoji: '🐼', category: 'Animals' },
  { id: 'fox', name: 'Fox', emoji: '🦊', category: 'Animals' },
  { id: 'owl', name: 'Owl', emoji: '🦉', category: 'Animals' },
  { id: 'penguin', name: 'Penguin', emoji: '🐧', category: 'Animals' },
  { id: 'unicorn', name: 'Unicorn', emoji: '🦄', category: 'Animals' },
  { id: 'dragon', name: 'Dragon', emoji: '🐉', category: 'Animals' },
  { id: 'turtle', name: 'Turtle', emoji: '🐢', category: 'Animals' },
  { id: 'hamster', name: 'Hamster', emoji: '🐹', category: 'Animals' },
];

export const SUBJECT_COLORS: Record<string, string> = {
  'Math': 'bg-blue-100 text-blue-700',
  'Science': 'bg-green-100 text-green-700',
  'English': 'bg-purple-100 text-purple-700',
  'History': 'bg-amber-100 text-amber-700',
  'Geography': 'bg-teal-100 text-teal-700',
  'Physics': 'bg-indigo-100 text-indigo-700',
  'Chemistry': 'bg-orange-100 text-orange-700',
  'Biology': 'bg-emerald-100 text-emerald-700',
  'Computer': 'bg-cyan-100 text-cyan-700',
  'Art': 'bg-pink-100 text-pink-700',
  'Music': 'bg-violet-100 text-violet-700',
  'P.E.': 'bg-red-100 text-red-700',
  'Other': 'bg-gray-100 text-gray-700',
};

export const SUBJECTS = ['Math', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'Biology', 'Computer', 'Art', 'Music', 'P.E.', 'Other'];

export const PLANNER_START = new Date(2026, 2, 1); // March 1, 2026
export const PLANNER_END = new Date(2027, 1, 28);  // February 28, 2027

export function isInPlannerRange(date: Date): boolean {
  return date >= PLANNER_START && date <= PLANNER_END;
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}
