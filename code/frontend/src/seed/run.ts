import { runAllSeeds } from './seedRunner';

declare const process: {
  exit: (code?: number) => never;
};

console.log('🌱 Starting Firestore database seeding from terminal...');
runAllSeeds()
  .then((result) => {
    if (result.success) {
      console.log('✅ Seeding finished successfully!');
      process.exit(0);
    } else {
      console.error('❌ Seeding completed with errors:', result.errors);
      process.exit(1);
    }
  })
  .catch((err) => {
    console.error('❌ Seeding crashed with critical error:', err);
    process.exit(1);
  });
