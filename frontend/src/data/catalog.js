export const curricula = [
  { id: 'cbse', name: 'CBSE', fullName: 'Central Board of Secondary Education', grades: ['5','6','7','8','9','10','11','12'], subjects: ['Mathematics','Science','English'], color: 'sage' },
  { id: 'icse', name: 'ICSE / ISC', fullName: 'Indian Certificate of Secondary Education and ISC', grades: ['5','6','7','8','9','10','11','12'], subjects: ['Mathematics','Science','English'], color: 'peach' },
  { id: 'cambridge', name: 'Cambridge IGCSE', fullName: 'Cambridge International General Certificate of Secondary Education', grades: ['9','10'], subjects: ['Mathematics','Physics','Chemistry','English'], color: 'gold' },
  { id: 'edexcel', name: 'Pearson Edexcel', fullName: 'Pearson Edexcel International GCSE', grades: ['9','10'], subjects: ['Mathematics','Physics','Chemistry','English'], color: 'lavender' },
  { id: 'ib', name: 'IB', fullName: 'International Baccalaureate', grades: ['MYP','DP'], subjects: ['Mathematics','Physics','Chemistry','English','Economics'], color: 'blue' }
];

// Original sample notes. Add subject content here as the library grows.
export const studyNotes = {
  Mathematics: { topic: 'Fractions and ratios', points: ['A fraction represents part of a whole. The denominator shows the number of equal parts.', 'To add fractions, first rewrite them with a common denominator.', 'A ratio compares quantities. Simplify it by dividing both terms by a common factor.'], practice: 'Simplify the ratio 12:18. Then calculate 1/3 + 1/6.' },
  Science: { topic: 'States of matter', points: ['Solids have a fixed shape and volume.', 'Liquids have a fixed volume and take the shape of their container.', 'Gases expand to fill their container. Heating can change the state of matter.'], practice: 'Describe what happens to water particles when ice melts.' },
  English: { topic: 'Reading comprehension', points: ['Identify the main idea of a passage before examining details.', 'Use evidence from the text to support an inference.', 'Consider how word choice affects the tone of a passage.'], practice: 'Read a short paragraph and summarize its main idea in one sentence.' },
  Physics: { topic: 'Motion and speed', points: ['Average speed equals total distance divided by total time.', 'Use consistent units, such as metres and seconds.', 'The slope of a distance-time graph represents speed.'], practice: 'A cyclist travels 120 m in 20 s. Calculate the average speed.' },
  Chemistry: { topic: 'Atoms and elements', points: ['An element contains atoms with the same number of protons.', 'The atomic number equals the number of protons.', 'Isotopes of an element have different numbers of neutrons.'], practice: 'Explain why atoms with six protons belong to the same element.' },
  Economics: { topic: 'Supply and demand', points: ['Demand describes the quantities buyers are willing and able to purchase at different prices.', 'Supply describes the quantities sellers are willing and able to offer.', 'Market equilibrium occurs where quantity supplied equals quantity demanded.'], practice: 'Describe how a rise in demand can affect the equilibrium price.' }
};

export const benefits = [
  ['01', 'Learn by doing', 'Practice with projects inspired by real-world challenges.'],
  ['02', 'Learn at your pace', 'Build a study routine that fits around your life.'],
  ['03', 'Grow with confidence', 'Develop practical skills you can carry into your next chapter.']
];
