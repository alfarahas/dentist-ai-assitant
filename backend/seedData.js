// backend/seedData.js
const mongoose = require('mongoose');
const DentalInfo = require('./models/DentalInfo');
require('dotenv').config();

const dentalData = [
  {
    title: 'Professional Teeth Cleaning',
    content: 'Professional teeth cleaning, also known as prophylaxis, is a routine procedure to remove plaque, tartar, and stains that regular brushing and flossing can\'t handle. It helps prevent cavities, gingivitis, and periodontal disease.',
    category: 'Procedures',
    tags: ['cleaning', 'scaling', 'polishing', 'prevention'],
    faqs: [
      {
        question: 'How often should I get my teeth cleaned?',
        answer: 'Most dentists recommend professional cleaning every 6 months.'
      },
      {
        question: 'Does teeth cleaning hurt?',
        answer: 'You may feel some discomfort, especially if you have sensitive teeth or gum inflammation, but it\'s generally not painful.'
      }
    ],
    estimatedDuration: '30-60 minutes',
    estimatedCost: '$75-$200',
    benefits: ['Prevents cavities', 'Freshens breath', 'Removes stains', 'Detects dental issues early']
  },
  {
    title: 'Root Canal Treatment',
    content: 'Root canal treatment is a dental procedure to treat infection at the center of a tooth (the pulp). It involves removing the bacteria and decay, cleaning and disinfecting the canal, and filling and sealing it.',
    category: 'Procedures',
    tags: ['root canal', 'endodontic', 'infection', 'pain'],
    faqs: [
      {
        question: 'Is root canal painful?',
        answer: 'Modern techniques make root canals no more uncomfortable than getting a filling.'
      },
      {
        question: 'How long does a root canal take?',
        answer: 'Most root canals take 1-2 appointments, each lasting about 90 minutes.'
      }
    ],
    estimatedDuration: '90 minutes per session',
    estimatedCost: '$700-$1,500',
    recoveryTime: 'Few days to a week',
    risks: ['Infection', 'Damage to surrounding tissue', 'Incomplete cleaning']
  },
  {
    title: 'Proper Brushing Technique',
    content: 'Brush your teeth twice daily for two minutes using fluoride toothpaste. Hold your brush at a 45-degree angle to your gums and use short back-and-forth strokes. Don\'t forget to brush your tongue!',
    category: 'Oral Hygiene',
    tags: ['brushing', 'hygiene', 'technique', 'fluoride'],
    faqs: [
      {
        question: 'What type of toothbrush should I use?',
        answer: 'Use a soft-bristled toothbrush that fits your mouth comfortably.'
      },
      {
        question: 'How often should I replace my toothbrush?',
        answer: 'Replace your toothbrush every 3-4 months or sooner if bristles are frayed.'
      }
    ],
    benefits: ['Removes plaque', 'Prevents cavities', 'Freshens breath', 'Prevents gum disease']
  },
  {
    title: 'Dental Emergency: What to Do',
    content: 'For dental emergencies, remain calm and contact your dentist immediately. For severe pain, bleeding, or trauma, go to the emergency room. Save knocked-out teeth by placing in milk or saliva.',
    category: 'Emergency',
    tags: ['emergency', 'pain', 'trauma', 'bleeding'],
    faqs: [
      {
        question: 'What constitutes a dental emergency?',
        answer: 'Severe pain, bleeding, knocked-out tooth, broken jaw, or abscess are dental emergencies.'
      },
      {
        question: 'Should I go to ER or dentist?',
        answer: 'For dental-specific issues, call your dentist first. For severe trauma or bleeding, go to ER.'
      }
    ]
  },
  {
    title: 'Dental Implants',
    content: 'Dental implants are artificial tooth roots placed in your jawbone to support replacement teeth. They provide a permanent solution for missing teeth and look and function like natural teeth.',
    category: 'Procedures',
    tags: ['implants', 'missing teeth', 'surgery', 'restoration'],
    faqs: [
      {
        question: 'How long do implants last?',
        answer: 'With proper care, implants can last a lifetime.'
      },
      {
        question: 'Are implants painful?',
        answer: 'The procedure is done under anesthesia, so you won\'t feel pain during. Some discomfort during recovery is normal.'
      }
    ],
    estimatedDuration: '3-6 months total (multiple appointments)',
    estimatedCost: '$3,000-$6,000 per implant',
    recoveryTime: 'Several months for osseointegration'
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/dentist-appointment');
    await DentalInfo.deleteMany({});
    await DentalInfo.insertMany(dentalData);
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();