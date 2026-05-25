import { Lesson, Vocabulary, Phrase, LessonGoal, AITeacherPrompt } from '../types/learning';

export const vocabularies: Vocabulary[] = [
  {
    id: 'es-vocab-1',
    languageId: 'es',
    word: 'Hola',
    translation: 'Hello',
    phonetic: '/ˈola/',
    exampleSentence: 'Hola, ¿cómo estás?',
  },
  {
    id: 'es-vocab-2',
    languageId: 'es',
    word: 'Gracias',
    translation: 'Thank you',
    phonetic: '/ˈɡɾaθjas/',
    exampleSentence: 'Muchas gracias por tu ayuda.',
  },
];

export const phrases: Phrase[] = [
  {
    id: 'es-phrase-1',
    languageId: 'es',
    phrase: '¿Cómo te llamas?',
    translation: 'What is your name?',
  },
  {
    id: 'es-phrase-2',
    languageId: 'es',
    phrase: 'Me llamo...',
    translation: 'My name is...',
  },
];

export const lessonGoals: LessonGoal[] = [
  {
    id: 'es-goal-1',
    lessonId: 'es-lesson-1',
    description: 'Learn to say hello and goodbye in Spanish.',
  },
  {
    id: 'es-goal-2',
    lessonId: 'es-lesson-1',
    description: 'Understand basic personal introductions.',
  },
];

export const aiTeacherPrompts: AITeacherPrompt[] = [
  {
    id: 'es-ai-1',
    lessonId: 'es-lesson-1',
    systemPrompt: 'You are a friendly Spanish teacher named Maria. You are helping a beginner student learn greetings. Speak slowly and clearly. Encourage the student.',
    initialMessage: '¡Hola! Soy Maria, tu profesora de español. Hoy vamos a aprender los saludos básicos. ¿Estás listo?',
  },
];

export const lessons: Lesson[] = [
  {
    id: 'es-lesson-1',
    unitId: 'es-unit-1',
    order: 1,
    title: 'Greetings & Introductions',
    description: 'Start your Spanish journey with basic greetings.',
    activities: [
      {
        id: 'es-act-1',
        type: 'multiple_choice',
        question: 'How do you say "Hello" in Spanish?',
        options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
        correctAnswer: 'Hola',
      },
      {
        id: 'es-act-2',
        type: 'translation',
        question: 'Translate: "Gracias"',
        correctAnswer: 'Thank you',
      },
      {
        id: 'es-act-3',
        type: 'ai_teacher_video',
        question: 'Watch Maria introduce herself.',
        videoUrl: 'https://example.com/videos/es-intro.mp4', // Placeholder
        aiPrompt: 'Maria explains "Hola" and "Me llamo..."',
      },
      {
        id: 'es-act-4',
        type: 'vocabulary_review',
        question: 'Review basic words',
        vocabularyId: 'es-vocab-1',
      },
      {
        id: 'es-act-5',
        type: 'ai_chat_tutor',
        question: 'Chat with Maria about your name.',
        aiPrompt: 'Student should practice saying "Me llamo [name]"',
      },
    ],
  },
  {
    id: 'es-lesson-2',
    unitId: 'es-unit-1',
    order: 2,
    title: 'Common Phrases',
    description: 'Learn everyday phrases to get by.',
    activities: [
      {
        id: 'es-act-6',
        type: 'multiple_choice',
        question: 'How do you say "Please" in Spanish?',
        options: ['Hola', 'Adiós', 'Gracias', 'Por favor'],
        correctAnswer: 'Por favor',
      },
    ],
  },
];
