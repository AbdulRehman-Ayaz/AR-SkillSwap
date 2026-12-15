export const SKILL_QUIZZES = {
  'Python Programming': [
    {
      question: 'Which data structure in Python is ordered, mutable, and allows duplicate elements?',
      options: ['Tuple', 'Set', 'List', 'Dictionary'],
      correctIndex: 2,
    },
    {
      question: 'What is the output of len("AR SkillSwap".split())?',
      options: ['12', '2', '1', '3'],
      correctIndex: 1,
    },
    {
      question: 'Which keyword is used to handle exceptions safely in Python?',
      options: ['catch', 'except', 'error', 'rescue'],
      correctIndex: 1,
    },
    {
      question: 'What does a list comprehension [x*2 for x in range(3)] produce?',
      options: ['[0, 2, 4]', '[2, 4, 6]', '[1, 2, 3]', '[0, 1, 2]'],
      correctIndex: 0,
    },
  ],
  'Graphic Designing': [
    {
      question: 'Which color model is standard for print materials like posters and flyers?',
      options: ['RGB', 'CMYK', 'HEX', 'HSL'],
      correctIndex: 1,
    },
    {
      question: 'What does "kerning" refer to in typography?',
      options: [
        'Line height between paragraphs',
        'Space between two specific characters',
        'Font weight thickness',
        'Border radius of a frame',
      ],
      correctIndex: 1,
    },
    {
      question: 'Which file format preserves infinitely scalable vector paths?',
      options: ['JPEG', 'PNG', 'SVG', 'WEBP'],
      correctIndex: 2,
    },
    {
      question: 'What is the main purpose of visual hierarchy in a layout?',
      options: [
        'Using as many fonts as possible',
        'Guiding the viewer’s eye to the most important element first',
        'Removing all whitespace',
        'Increasing file size',
      ],
      correctIndex: 1,
    },
  ],
  'Figma UI/UX': [
    {
      question: 'What does Auto Layout in Figma allow frames to do?',
      options: [
        'Automatically export to MP4',
        'Dynamically resize and align child elements when content changes',
        'Convert raster images to 3D',
        'Disable responsive constraints',
      ],
      correctIndex: 1,
    },
    {
      question: 'Why are Components and Variants used in a UI design system?',
      options: [
        'To reuse consistent buttons/cards and update all instances from one master',
        'To make the file heavier',
        'To lock text layers permanently',
        'To bypass user testing',
      ],
      correctIndex: 0,
    },
    {
      question: 'What is the recommended minimum touch target size for mobile buttons?',
      options: ['16x16 px', '24x24 px', '44x44 px', '10x10 px'],
      correctIndex: 2,
    },
    {
      question: 'Which principle ensures text is readable against its background color?',
      options: ['Contrast ratio', 'Drop shadow blur', 'Parallax scroll', 'Kerning'],
      correctIndex: 0,
    },
  ],
  'Video Editing': [
    {
      question: 'What is a "J-Cut" in video editing?',
      options: [
        'A sudden jump cut between two angles',
        'Audio from the next scene starts before the video transitions',
        'Speeding up footage by 200%',
        'Adding a black-and-white filter',
      ],
      correctIndex: 1,
    },
    {
      question: 'Which frame rate is most commonly used for smooth cinematic storytelling?',
      options: ['12 fps', '24 fps', '90 fps', '120 fps'],
      correctIndex: 1,
    },
    {
      question: 'What does "keyframing" allow you to animate over time?',
      options: [
        'Only audio volume',
        'Position, scale, opacity, and effects between two points',
        'Export file name',
        'Camera lens aperture',
      ],
      correctIndex: 1,
    },
    {
      question: 'Why are proxy files used when editing 4K footage?',
      options: [
        'To make timeline playback smooth on standard laptops',
        'To increase export resolution to 8K',
        'To delete original clips',
        'To record voiceovers',
      ],
      correctIndex: 0,
    },
  ],
  'React & Tailwind': [
    {
      question: 'Which React hook is used to store and update local component state?',
      options: ['useEffect', 'useState', 'useMemo', 'useRef'],
      correctIndex: 1,
    },
    {
      question: 'In Tailwind CSS, what does "flex items-center justify-between" do?',
      options: [
        'Centers items vertically and spaces them across the horizontal axis',
        'Stacks items vertically with a grid',
        'Hides overflow text',
        'Adds a 2px border',
      ],
      correctIndex: 0,
    },
    {
      question: 'Why should lists rendered with .map() include a unique "key" prop?',
      options: [
        'To style the first element',
        'So React can efficiently track which items changed, added, or removed',
        'To encrypt component props',
        'To trigger CSS animations automatically',
      ],
      correctIndex: 1,
    },
    {
      question: 'When does useEffect(() => { ... }, []) run?',
      options: [
        'On every keystroke',
        'Only once after the initial component mount',
        'Before HTML loads',
        'Only when the tab closes',
      ],
      correctIndex: 1,
    },
  ],
  'Digital Marketing': [
    {
      question: 'What does CTR stand for in digital campaign analytics?',
      options: [
        'Cost To Reach',
        'Click-Through Rate',
        'Content Time Ratio',
        'Customer Trust Rating',
      ],
      correctIndex: 1,
    },
    {
      question: 'Which metric measures how many people complete a desired action?',
      options: ['Impressions', 'Conversion Rate', 'Bounce Rate', 'Reach'],
      correctIndex: 1,
    },
    {
      question: 'What is A/B testing used for?',
      options: [
        'Comparing two versions of a page or ad to see which performs better',
        'Deleting old social posts',
        'Buying followers',
        'Encrypting landing pages',
      ],
      correctIndex: 0,
    },
    {
      question: 'Which stage of a marketing funnel focuses on educating new audiences?',
      options: ['Bottom of Funnel', 'Top of Funnel (Awareness)', 'Checkout', 'Retention'],
      correctIndex: 1,
    },
  ],
  'SQL & Databases': [
    {
      question: 'Which SQL clause filters rows before any grouping occurs?',
      options: ['ORDER BY', 'WHERE', 'GROUP BY', 'LIMIT'],
      correctIndex: 1,
    },
    {
      question: 'What does a Primary Key guarantee in a relational table?',
      options: [
        'Values can be duplicated',
        'Every row is uniquely identified and non-null',
        'Columns are sorted alphabetically',
        'Data is stored as JSON',
      ],
      correctIndex: 1,
    },
    {
      question: 'Which JOIN returns only matching rows from both tables?',
      options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'FULL OUTER JOIN'],
      correctIndex: 2,
    },
    {
      question: 'Which SQL statement removes existing rows from a table?',
      options: ['DROP', 'DELETE', 'REMOVE', 'TRUNCATE COLUMN'],
      correctIndex: 1,
    },
  ],
  'Linux & Networking': [
    {
      question: 'Which Linux command lists files including hidden ones with permissions?',
      options: ['cd -a', 'ls -la', 'pwd -all', 'cat -l'],
      correctIndex: 1,
    },
    {
      question: 'Which port does HTTPS use by default?',
      options: ['21', '22', '80', '443'],
      correctIndex: 3,
    },
    {
      question: 'What does DNS translate human-readable domain names into?',
      options: ['MAC addresses', 'IP addresses', 'HTML tags', 'SSH keys'],
      correctIndex: 1,
    },
    {
      question: 'Which command checks network connectivity to a host using ICMP packets?',
      options: ['ping', 'chmod', 'grep', 'mkdir'],
      correctIndex: 0,
    },
  ],
  'Public Speaking & Pitching': [
    {
      question: 'What is the strongest way to open a 2-minute product pitch?',
      options: [
        'Reading your slide footer',
        'A clear problem hook that the audience immediately relates to',
        'Listing every library in package.json',
        'Apologizing for nervousness',
      ],
      correctIndex: 1,
    },
    {
      question: 'Why is pacing and deliberate pausing effective during a demo?',
      options: [
        'It gives judges time to absorb key features and builds authority',
        'It makes the speaker look unsure',
        'It fills silence with filler words',
        'It shortens the product',
      ],
      correctIndex: 0,
    },
    {
      question: 'What should each slide or demo beat focus on?',
      options: [
        'Dense paragraphs of text',
        'One clear idea or working user outcome',
        '10 competing charts',
        'Unrelated trivia',
      ],
      correctIndex: 1,
    },
    {
      question: 'How should you handle a tough judge question you are partially unsure about?',
      options: [
        'Guess confidently and make up metrics',
        'Answer what you verified directly and explain your next engineering step',
        'Change the subject',
        'Skip the question',
      ],
      correctIndex: 1,
    },
  ],
};

export const AVAILABLE_QUIZ_SKILLS = Object.keys(SKILL_QUIZZES);

export function getQuizForSkill(skillName = '') {
  const key = Object.keys(SKILL_QUIZZES).find(
    (k) =>
      k.toLowerCase() === skillName.toLowerCase() ||
      skillName.toLowerCase().includes(k.toLowerCase().split(' ')[0])
  );
  if (key) return { topic: key, questions: SKILL_QUIZZES[key] };

  return {
    topic: skillName || 'General Skill Readiness',
    questions: [
      {
        question: `How comfortable are you applying ${skillName || 'this skill'} in a real project?`,
        options: [
          'Just starting out — never built anything yet',
          'Know the basics and followed 1–2 tutorials',
          'Built small personal projects independently',
          'Confident building and teaching others',
        ],
        correctIndex: 3,
      },
      {
        question: 'When learning a new concept, what helps you progress fastest?',
        options: [
          'Hands-on guided practice with a peer',
          'Reading documentation only',
          'Watching passive videos without practicing',
          'Memorizing definitions',
        ],
        correctIndex: 0,
      },
      {
        question: 'How ready are you to collaborate in a 45-minute peer barter session?',
        options: [
          'Need step-by-step fundamentals first',
          'Ready to practice intermediate workflows',
          'Ready for advanced critique and real project building',
          'Unsure',
        ],
        correctIndex: 2,
      },
    ],
  };
}

export function getStageFromScore(score) {
  if (score >= 75) return 'Advanced';
  if (score >= 50) return 'Intermediate';
  return 'Beginner';
}
