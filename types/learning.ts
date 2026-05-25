export type LanguageCode = "es" | "fr" | "de" | "it" | "pt" | "en";

export interface Language {
  id: string;
  code: LanguageCode;
  name: string;
  flag: string; // Emoji, asset path or URL
}

export interface Unit {
  id: string;
  languageId: string;
  order: number;
  title: string;
  description: string;
}

export type ActivityType =
  | "multiple_choice"
  | "translation"
  | "audio_listen"
  | "vocabulary_review"
  | "ai_teacher_video"
  | "ai_chat_tutor";

export interface Activity {
  id: string;
  type: ActivityType;
  question: string;
  options?: string[];
  correctAnswer?: string;
  audioUrl?: string;
  videoUrl?: string;
  vocabularyId?: string;
  aiPrompt?: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  order: number;
  title: string;
  description: string;
  activities: Activity[];
}

export interface Vocabulary {
  id: string;
  languageId: string;
  word: string;
  translation: string;
  phonetic?: string;
  audioUrl?: string;
  exampleSentence?: string;
}

export interface Phrase {
  id: string;
  languageId: string;
  phrase: string;
  translation: string;
  audioUrl?: string;
}

export interface LessonGoal {
  id: string;
  lessonId: string;
  description: string;
}

export interface AITeacherPrompt {
  id: string;
  lessonId: string;
  systemPrompt: string;
  initialMessage: string;
}
