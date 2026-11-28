// =====================================================================
//  Static app data: exercise library, medal tiers and demo friends.
//  Add new exercises to EXERCISES and they show up in the picker,
//  the how-to sheet and the ranks screen automatically.
// =====================================================================

export const MUSCLE_GROUPS = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Glutes']

export const EXERCISES = [
  {
    name: 'Bench Press',
    muscle: 'Chest',
    equipment: 'Barbell',
    videoUrl: null, // add a YouTube/embed link later
    steps: [
      'Lie on the bench with your eyes under the bar and feet flat on the floor.',
      'Grip slightly wider than shoulder width, squeeze your shoulder blades together.',
      'Lower the bar under control to your lower chest, elbows at roughly 45°.',
      'Press back up until your arms are straight, keeping your glutes on the bench.',
    ],
    tip: 'Keep your wrists stacked over your elbows the whole time.',
  },
  {
    name: 'Squat',
    muscle: 'Legs',
    equipment: 'Barbell',
    videoUrl: null,
    steps: [
      'Set the bar on your upper back and step out with feet about shoulder width apart.',
      'Brace your core, then sit down and back while keeping your chest up.',
      'Go down until your hips are at least level with your knees.',
      'Drive through your whole foot to stand back up.',
    ],
    tip: 'Let your knees track in the same direction as your toes.',
  },
  {
    name: 'Deadlift',
    muscle: 'Back',
    equipment: 'Barbell',
    videoUrl: null,
    steps: [
      'Stand with the bar over your mid-foot, feet hip width apart.',
      'Hinge down and grip the bar just outside your legs.',
      'Flatten your back, pull the slack out of the bar and brace.',
      'Push the floor away and stand tall, then lower the bar the same way.',
    ],
    tip: 'Keep the bar close enough to brush your legs on the way up.',
  },
  {
    name: 'Overhead Press',
    muscle: 'Shoulders',
    equipment: 'Barbell',
    videoUrl: null,
    steps: [
      'Hold the bar on your front shoulders with a grip just outside shoulder width.',
      'Squeeze your glutes and brace your core.',
      'Press the bar straight up, moving your head back slightly to clear it.',
      'Lock out overhead with the bar over your mid-foot, then lower under control.',
    ],
    tip: 'Do not lean back to finish the rep – lower the weight instead.',
  },
  {
    name: 'Barbell Row',
    muscle: 'Back',
    equipment: 'Barbell',
    videoUrl: null,
    steps: [
      'Hinge forward to about 45° with a slight bend in the knees.',
      'Let the bar hang at arm’s length with an overhand grip.',
      'Pull the bar to your lower ribs, leading with your elbows.',
      'Lower it under control without letting your back round.',
    ],
    tip: 'Think about pulling your elbows back, not lifting with your hands.',
  },
  {
    name: 'Pull-up',
    muscle: 'Back',
    equipment: 'Bodyweight',
    videoUrl: null,
    steps: [
      'Hang from the bar with hands just outside shoulder width.',
      'Pull your shoulders down and back before you bend your arms.',
      'Pull until your chin is over the bar.',
      'Lower all the way down to a full hang.',
    ],
    tip: 'Log your bodyweight (plus any added weight) as the kg value.',
  },
  {
    name: 'Incline Dumbbell Press',
    muscle: 'Chest',
    equipment: 'Dumbbells',
    videoUrl: null,
    steps: [
      'Set the bench to about 30° and sit with a dumbbell on each thigh.',
      'Kick the weights up as you lie back and hold them over your chest.',
      'Lower until you feel a stretch in your chest.',
      'Press up and slightly together.',
    ],
    tip: 'A lower incline hits more chest; a higher one hits more shoulder.',
  },
  {
    name: 'Romanian Deadlift',
    muscle: 'Legs',
    equipment: 'Barbell',
    videoUrl: null,
    steps: [
      'Stand tall holding the bar at hip height.',
      'Push your hips back with soft knees, sliding the bar down your thighs.',
      'Stop when you feel a strong hamstring stretch, usually just below the knee.',
      'Drive your hips forward to stand back up.',
    ],
    tip: 'Your back angle changes; your knee angle barely does.',
  },
  {
    name: 'Leg Press',
    muscle: 'Legs',
    equipment: 'Machine',
    videoUrl: null,
    steps: [
      'Sit with your back flat against the pad and feet shoulder width on the platform.',
      'Release the safeties and lower the platform toward you.',
      'Go as deep as you can without your lower back lifting off the pad.',
      'Press back up without locking your knees hard.',
    ],
    tip: 'Higher foot placement works glutes and hamstrings more.',
  },
  {
    name: 'Lat Pulldown',
    muscle: 'Back',
    equipment: 'Cable',
    videoUrl: null,
    steps: [
      'Sit with your thighs under the pad and grip the bar wide.',
      'Lean back slightly and pull the bar to your upper chest.',
      'Squeeze your lats at the bottom.',
      'Let the bar rise under control until your arms are straight.',
    ],
    tip: 'Avoid swinging – the weight should move, not your torso.',
  },
  {
    name: 'Hip Thrust',
    muscle: 'Glutes',
    equipment: 'Barbell',
    videoUrl: null,
    steps: [
      'Sit with your upper back against a bench and the bar over your hips.',
      'Plant your feet so your shins are vertical at the top.',
      'Drive through your heels and lift your hips until your body is flat.',
      'Squeeze your glutes at the top, then lower.',
    ],
    tip: 'Tuck your chin and keep your ribs down at the top.',
  },
  {
    name: 'Lateral Raise',
    muscle: 'Shoulders',
    equipment: 'Dumbbells',
    videoUrl: null,
    steps: [
      'Stand with a dumbbell in each hand at your sides.',
      'Raise your arms out to the side with a slight bend in the elbows.',
      'Stop at shoulder height.',
      'Lower slowly.',
    ],
    tip: 'Light weight and strict form beat heavy swinging here.',
  },
  {
    name: 'Bicep Curl',
    muscle: 'Arms',
    equipment: 'Dumbbells',
    videoUrl: null,
    steps: [
      'Stand with a dumbbell in each hand, palms facing forward.',
      'Keep your elbows pinned to your sides.',
      'Curl the weights up to your shoulders.',
      'Lower all the way down.',
    ],
    tip: 'Control the lowering part – it is half the work.',
  },
  {
    name: 'Tricep Pushdown',
    muscle: 'Arms',
    equipment: 'Cable',
    videoUrl: null,
    steps: [
      'Face the cable stack holding the bar or rope at chest height.',
      'Keep your elbows tucked by your sides.',
      'Push down until your arms are fully straight.',
      'Let it come back up to about 90° at the elbow.',
    ],
    tip: 'Only your forearms should move.',
  },
]

/** Find library info for an exercise name (returns undefined for custom exercises). */
export function findExercise(name) {
  return EXERCISES.find((e) => e.name.toLowerCase() === name.toLowerCase())
}

// The big lifts always shown on the ranks screen, even before you log them.
export const CORE_LIFTS = ['Bench Press', 'Squat', 'Deadlift', 'Overhead Press']

// Medal tiers by total kg lifted (kg × reps, summed over all completed sets) for one exercise.
export const MEDAL_TIERS = [
  { id: 'bronze', name: 'Bronze', min: 5_000, color: '#c47a3f', light: '#f0b27a', dark: '#6e3b17' },
  { id: 'silver', name: 'Silver', min: 25_000, color: '#b9bfc8', light: '#f1f3f6', dark: '#5d636c' },
  { id: 'gold', name: 'Gold', min: 100_000, color: '#e2b53a', light: '#fbe7a1', dark: '#7a5a0c' },
  { id: 'platinum', name: 'Platinum', min: 250_000, color: '#6fd6c3', light: '#d4fbf3', dark: '#1d6a5c' },
  { id: 'diamond', name: 'Diamond', min: 500_000, color: '#7fb0ff', light: '#e2ecff', dark: '#24479a' },
]

// Demo data for the leaderboard until real friends/accounts exist.
export const DEMO_FRIENDS = [
  { id: 'f1', name: 'Markus', volumes: { 'Bench Press': 84_200, Squat: 121_500, Deadlift: 143_000, 'Overhead Press': 31_800 } },
  { id: 'f2', name: 'Ida', volumes: { 'Bench Press': 22_400, Squat: 98_700, Deadlift: 76_300, 'Overhead Press': 12_900 } },
  { id: 'f3', name: 'Jonas', volumes: { 'Bench Press': 132_600, Squat: 64_200, Deadlift: 88_900, 'Overhead Press': 41_200 } },
  { id: 'f4', name: 'Sara', volumes: { 'Bench Press': 9_800, Squat: 27_300, Deadlift: 30_100, 'Overhead Press': 4_600 } },
  { id: 'f5', name: 'Elias', volumes: { 'Bench Press': 51_000, Squat: 52_500, Deadlift: 260_400, 'Overhead Press': 18_300 } },
]
