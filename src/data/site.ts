export const site = {
  name: 'Osman',
  title: 'Osman | Developer',
  description:
    'First-Class Computer Science graduate building web, mobile and desktop apps. Looking for my first full-time developer role.',
  location: 'Essex, commutable to London',
  email: 'osmanm02@outlook.com',
  github: 'https://github.com/KingZxi',
  linkedin: 'https://www.linkedin.com/in/osman-mahmood-21b844269',
  // Set to '/cv.pdf' once the PDF is in /public
  cv: null as string | null,
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'Java', 'PHP', 'SQL'] },
  { group: 'Front end and mobile', items: ['React', 'React Native', 'Expo', 'Flutter', 'HTML', 'CSS', 'Sass'] },
  { group: 'Desktop', items: ['PySide6 (Qt)'] },
  { group: 'Back end and data', items: ['Node.js', 'Supabase', 'REST APIs', 'MySQL', 'SQLite', 'Firebase'] },
  { group: 'Testing and DevOps', items: ['pytest', 'flutter_test', 'Jest', 'JUnit', 'GitHub Actions', 'Git'] },
  { group: 'Also', items: ['TensorFlow', 'Keras', 'WordPress', 'Elementor', 'Godot 4', 'Blender'] },
];

export const experience = [
  {
    role: 'Web Developer',
    org: 'SpiderIT',
    where: 'Remote',
    when: 'Apr to Jun 2024',
    points: [
      'Built and delivered client websites in WordPress and Elementor, from requirements meetings through to handover.',
      'Worked on at least 5 client sites in 3 months, including redesigns for Norfolk Broads Exteriors and LynnFrame.',
      'Learned WordPress and Elementor on the job and was delivering client work within a week.',
    ],
  },
  {
    role: 'Trainee Web Developer (Scion Skills Bootcamp)',
    org: 'Netmatters',
    where: 'Remote',
    when: 'Jan to Mar 2024',
    points: [
      'Finished a full-time, 40-hour-a-week bootcamp in under 12 weeks (it usually takes 16).',
      'Built projects and coding assessments in HTML, CSS, JavaScript, TypeScript, React, PHP and SQL.',
    ],
  },
];

export const education = {
  degree: 'BSc Computer Science, First-Class Honours',
  org: 'University of Westminster',
  when: '2021 to 2025',
};

export const otherWork = [
  {
    title: 'Project Run',
    tag: 'In progress',
    text: 'A co-op rogue-lite FPS in Godot 4. The host runs the shared world and enemy AI, while each player’s movement stays responsive.',
    stack: 'Godot 4 · GDScript · Blender · Python',
  },
  {
    title: 'Client websites at SpiderIT',
    tag: '2024',
    text: 'At least five WordPress and Elementor sites in three months, including redesigns for Norfolk Broads Exteriors and LynnFrame.',
    stack: 'WordPress · Elementor',
  },
];
