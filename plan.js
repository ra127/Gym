/* The training plan. Edit this file to change exercises, sets or reps.
   Structure follows the Huberman Lab push/pull/legs answer (Andrew Huberman, Jeff Cavaliere, Andy Galpin),
   with each free-weight lift swapped for its machine version.
   sets/reps/rest = moderate phase (default). heavy = heavier phase; moves without it keep moderate reps. */
const HEAVY = { sets: 4, reps: '4–8', rest: '2–3 min' };
const HEAVY3 = { sets: 3, reps: '4–8', rest: '2–3 min' };
window.GYM_PLAN = {
  days: [
    {
      id: 'warmup', tab: 'Warm-up', kind: 'warmup', name: 'Warm-up', when: 'Before every session · gym or home', color: '#7c3aed',
      focus: 'All standing, no equipment: warm up your body and loosen every joint',
      intro: 'Built on the RAMP method that coaches use (Raise, Activate, Mobilise, Potentiate). Raise: start with 1 minute of brisk marching on the spot, swinging your arms. Then do the 8 moves below, all standing, going straight from one to the next. A wall is the only thing you need.',
      unit: 'moves', time: '≈ 5 min',
      finisher: 'Potentiate: start your session with one light set (about half your working weight) of the first exercise. For the kettlebell, that is 5 easy deadlifts.',
      exercises: [
        { id: 'w-arm-circles', img: 'wu-arm-circles', imgNote: '', photo: true, primary: ["sideDelt", "frontDelt"], secondary: ["traps"],
          name: "Arm circles", muscles: "Shoulders", sets: 1, reps: "10 each way", rest: '—', nolog: true,
          setup: [], how: ["Stand tall, arms straight out to the sides at shoulder height.", "Make circles, small at first and then bigger. After 10, reverse direction."], tip: "Gets the shoulders ready for pressing and pulling.", alt: '' },
        { id: 'w-hip-circles', img: 'wu-hip-circles', imgNote: '', photo: true, primary: ["glutes", "adductors"], secondary: ["abs"],
          name: "Standing hip circles", muscles: "Hips \u00b7 glutes", sets: 1, reps: "5 each way, per leg", rest: '—', nolog: true,
          setup: [], how: ["Stand next to a wall and touch it lightly for balance. Lift one knee to hip height.", "Draw a big circle with the knee: out, around and down. Then the other way. Switch legs."], tip: "Loosens the hips for squats, leg press and swings.", alt: '' },
        { id: 'w-leg-swing-front', img: 'wu-leg-swing-front', imgNote: '', photo: true, primary: ["hamstrings", "glutes"], secondary: ["quads", "abs"],
          name: "Leg swings (front to back)", muscles: "Hamstrings \u00b7 hip flexors \u00b7 glutes", sets: 1, reps: "10 per leg", rest: '—', nolog: true,
          setup: [], how: ["Stand side-on to a wall with one hand on it.", "Swing the outside leg forwards and backwards like a pendulum, a little higher each time. Switch legs."], tip: "Stay tall and relaxed. Let the swing grow on its own; don\u2019t kick hard.", alt: '' },
        { id: 'w-leg-swing-side', img: 'wu-leg-swing-side', imgNote: '', photo: true, primary: ["adductors", "glutes"], secondary: ["abs"],
          name: "Leg swings (side to side)", muscles: "Inner and outer hips", sets: 1, reps: "10 per leg", rest: '—', nolog: true,
          setup: [], how: ["Face the wall with one or both hands on it.", "Swing one leg out to the side and back across your body. Switch legs."], tip: "Small swings first, then bigger.", alt: '' },
        { id: 'w-knee-circles', img: 'wu-knee-circles', imgNote: '', photo: true, primary: ["quads"], secondary: ["calves"],
          name: "Knee circles", muscles: "Knees \u00b7 ankles", sets: 1, reps: "10 each way", rest: '—', nolog: true,
          setup: [], how: ["Feet together, knees slightly bent, hands just above your knees.", "Make slow circles with both knees together, then reverse."], tip: "Gentle and small. Stop if anything pinches.", alt: '' },
        { id: 'w-squat', img: 'wu-squat', imgNote: '', photo: true, primary: ["quads", "glutes"], secondary: ["adductors", "hamstrings"],
          name: "Bodyweight squat", muscles: "Thighs \u00b7 glutes", sets: 1, reps: "10", rest: '—', nolog: true,
          setup: [], how: ["Feet shoulder-width, hands behind your head or arms out in front.", "Sit back and down as far as is comfortable, then stand up tall."], tip: "Only as low as feels easy. Depth comes with time.", alt: '' },
        { id: 'w-reach', img: 'wu-toe-touch', imgNote: '', photo: true, primary: ["hamstrings"], secondary: ["lowerBack", "glutes"],
          name: "Toe-touch reach", muscles: "Hamstrings \u00b7 lower back", sets: 1, reps: "8 slow", rest: '—', nolog: true,
          setup: [], how: ["Stand tall with soft knees.", "Slowly reach down your legs as far as is comfortable, then roll back up."], tip: "Bend your knees as much as you need. Touching your toes isn\u2019t the goal.", alt: '' },
        { id: 'w-walking-lunge', img: 'wu-walking-lunge', imgNote: '', photo: true, primary: ["quads", "glutes"], secondary: ["hamstrings", "calves"],
          name: "Walking lunge", muscles: "Thighs \u00b7 glutes \u00b7 balance", sets: 1, reps: "5 per leg", rest: '—', nolog: true,
          setup: [], how: ["Stand tall, hands on your hips.", "Take a long step forward and lower your back knee towards the floor. Push up and step through into the next lunge."], tip: "Short steps and a shallow dip are fine. Use a wall for balance.", alt: '' }
      ]
    },
    {
      id: 'push', tab: 'Push', kind: 'gym', name: 'Push', when: 'Day 1 · e.g. Monday', color: '#ea580c',
      focus: 'Chest, shoulders, triceps',
      warmup: 'Do the 5-minute Warm-up tab, then 3 min easy bike and 1 light set of the chest press.',
      finisher: '15–20 min incline walk on the treadmill (incline 6–10 %, 4.5–5.5 km/h). You should be able to talk in short sentences.',
      exercises: [
        {
          id: 'chest-press', img: 'machine-bench-press', imgNote: '', replaces: 'Bench press',
          primary: ['chest'], secondary: ['frontDelt', 'triceps'],
          name: 'Seated chest press', muscles: 'Chest · front shoulders · triceps',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY,
          setup: ['Set the seat so the handles line up with the middle of your chest.', 'Feet flat, back and head against the pad.'],
          how: ['Push the handles forward until your arms are almost straight. Don’t lock your elbows.', 'Bring them back slowly (2–3 s) until you feel a light stretch across your chest.'],
          tip: 'Keep your shoulders down and back. Breathe out as you push.',
          alt: 'Smith machine bench press'
        },
        {
          id: 'shoulder-press', img: 'seated-shoulder-press-machine', imgNote: '', replaces: 'Overhead press',
          primary: ['frontDelt', 'sideDelt'], secondary: ['triceps', 'traps'],
          name: 'Machine shoulder press', muscles: 'Shoulders · triceps',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY3,
          setup: ['Set the seat so the handles start at shoulder height.', 'Back flat on the pad.'],
          how: ['Press the handles up until your arms are almost straight.', 'Lower slowly back to shoulder height.'],
          tip: 'Don’t arch your lower back off the pad. If it arches, the weight is too heavy.',
          alt: 'Smith machine seated press'
        },
        {
          id: 'incline-press', img: 'incline-chest-press', imgNote: '', replaces: 'Incline dumbbell press',
          primary: ['chest'], secondary: ['frontDelt', 'triceps'],
          name: 'Incline chest press machine', muscles: 'Upper chest · front shoulders · triceps',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY3,
          setup: ['Seat set so the handles start level with your upper chest.', 'Back and head on the pad.'],
          how: ['Press up and forward until your arms are almost straight.', 'Lower slowly until your hands are by your upper chest.'],
          tip: 'Think of pushing towards the ceiling in front of you, not straight up.',
          alt: 'Smith machine incline press, or a low-to-high cable fly'
        },
        {
          id: 'lateral-raise', img: 'lateral-dumbbell-raises', imgNote: 'Free-weight version: dumbbell lateral raise. Same movement as the machine. Use it if the machine is busy or missing (start with 4–6 kg).', replaces: 'Lateral raises',
          primary: ['sideDelt'], secondary: ['traps'],
          name: 'Machine lateral raise', muscles: 'Side shoulders',
          sets: 3, reps: '12–15', rest: '60 s',
          setup: ['Pads on the outside of your upper arms.', 'Line your shoulder up with the machine’s pivot.'],
          how: ['Raise your arms out to the side up to shoulder height. Pause.', 'Lower slowly over 2–3 s.'],
          tip: 'Lead with your elbows and don’t shrug. Keep this one light, even in the heavy phase.',
          alt: 'Cable lateral raise, or the dumbbell raise shown above'
        },
        {
          id: 'dip-machine', img: 'tricep-dips', imgNote: '', replaces: 'Tricep dips',
          primary: ['triceps'], secondary: ['chest', 'frontDelt'],
          name: 'Seated dip machine', muscles: 'Triceps · lower chest',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY3,
          setup: ['Seat set so the handles are just below your chest when you hold them.', 'Sit tall, belt or thigh pad snug if there is one.'],
          how: ['Push the handles down until your arms are straight.', 'Let them come back up slowly until your elbows are bent to about 90°.'],
          tip: 'Keep your elbows close to your body and your shoulders down.',
          alt: 'Assisted dip machine, or cable triceps pushdown'
        }
      ]
    },
    {
      id: 'pull', tab: 'Pull', kind: 'gym', name: 'Pull', when: 'Day 2 · e.g. Wednesday', color: '#2563eb',
      focus: 'Back, rear shoulders, biceps',
      warmup: 'Do the 5-minute Warm-up tab, then 3 min easy rowing machine and 1 light set of the lat pulldown.',
      finisher: '15–20 min incline walk or easy bike.',
      exercises: [
        {
          id: 'lat-pulldown', img: 'wide-grip-lat-pull-down', imgNote: '', replaces: 'Pull-ups',
          primary: ['lats'], secondary: ['biceps', 'midBack', 'rearDelt'],
          name: 'Lat pulldown', muscles: 'Back (lats) · biceps',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY,
          setup: ['Thigh pad snug on your legs.', 'Grip the bar a little wider than your shoulders.'],
          how: ['Lean back slightly and pull the bar to your upper chest by driving your elbows down.', 'Let it rise slowly until your arms are straight.'],
          tip: 'Pull to the front, never behind your neck. Chest up.',
          alt: 'Assisted pull-up machine (a step towards real pull-ups)'
        },
        {
          id: 'seated-row', img: 'seated-cable-rows', imgNote: 'Shown on the cable row. The row machine with a chest pad works the same way.', replaces: 'Bent-over rows',
          primary: ['midBack', 'lats'], secondary: ['rearDelt', 'biceps', 'traps'],
          name: 'Seated row (machine)', muscles: 'Upper back · lats · biceps',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY,
          setup: ['Chest against the pad, seat set so handles are at chest height.', 'Arms straight at the start.'],
          how: ['Pull the handles towards your lower ribs and squeeze your shoulder blades together.', 'Return slowly and let your shoulders reach forward a little.'],
          tip: 'Keep your chest on the pad. Don’t throw your body back to move the weight.',
          alt: 'Seated cable row with a V-handle, or T-bar row machine'
        },
        {
          id: 'one-arm-row', img: 'seated-cable-rows', imgNote: 'Same set-up as the cable row, but holding one handle with one hand.', replaces: 'Single-arm dumbbell rows',
          primary: ['lats'], secondary: ['midBack', 'biceps'],
          name: 'Single-arm cable row', muscles: 'Lats · upper back · biceps',
          sets: 3, reps: '8–12 each', rest: '60 s', heavy: HEAVY3,
          setup: ['Low cable with a single handle. Sit on the bench, feet on the plate, knees soft.', 'Hold the handle in one hand, free hand on your thigh.'],
          how: ['Pull the handle to your hip, elbow close to your side, without twisting your body.', 'Reach forward slowly for a stretch. Do all reps, then switch arms.'],
          tip: 'Start each set with your weaker arm and match the reps on the other side.',
          alt: 'Single-arm row on the row machine (if its handles move independently)'
        },
        {
          id: 'rear-delt-raise', free: true, img: 'lying-rear-lateral-raise', imgNote: '', replaces: 'Face pulls',
          primary: ['rearDelt'], secondary: ['midBack', 'traps'],
          name: 'Chest-supported rear-delt raise', muscles: 'Rear shoulders · upper back',
          sets: 3, reps: '12–15', rest: '60 s',
          setup: ['Set an adjustable bench to a low incline and lie on it chest down.', 'Hold a light dumbbell in each hand (start with 3–5 kg), arms hanging straight down.'],
          how: ['Raise your arms out to the sides in a wide arc until they are level with your back. Squeeze your shoulder blades.', 'Lower slowly.'],
          tip: 'Keep it light and slow. The bench stops you swinging, so all the work goes to the rear shoulders.',
          alt: 'Reverse pec deck machine, or cable face pull with a rope'
        },
        {
          id: 'biceps-curl', img: 'bicep-curl-with-machine', imgNote: '', replaces: 'Barbell curls',
          primary: ['biceps'], secondary: ['forearms'],
          name: 'Machine biceps curl', muscles: 'Biceps',
          sets: 3, reps: '8–12', rest: '60 s', heavy: HEAVY3,
          setup: ['Upper arms flat on the pad, armpits snug against its top.', 'Elbows lined up with the machine’s pivot.'],
          how: ['Curl the handles up and squeeze.', 'Lower all the way down, slowly.'],
          tip: 'Keep your upper arms on the pad. No swinging.',
          alt: 'Cable curl with a straight bar'
        }
      ]
    },
    {
      id: 'legs', tab: 'Legs', kind: 'gym', name: 'Legs', when: 'Day 3 · e.g. Friday', color: '#16a34a',
      focus: 'Thighs, glutes, hamstrings, calves',
      warmup: 'Do the 5-minute Warm-up tab, then 3 min easy bike and 1 light set of the hack squat.',
      finisher: '10–15 min easy bike or walk to cool down.',
      exercises: [
        {
          id: 'hack-squat', img: 'hack-squat-machine', imgNote: '', replaces: 'Squats',
          primary: ['quads', 'glutes'], secondary: ['adductors', 'hamstrings'],
          name: 'Hack squat machine', muscles: 'Thighs (quads) · glutes',
          sets: 3, reps: '8–12', rest: '2 min', heavy: HEAVY,
          setup: ['Back and shoulders against the pads, feet shoulder-width in the middle of the plate.', 'Release the safety handles.'],
          how: ['Bend your knees and sit down until your thighs are about parallel to the plate.', 'Push back up through your whole foot. Don’t lock your knees at the top.'],
          tip: 'Only go as deep as you can keep your lower back on the pad. Start with the empty machine.',
          alt: 'Smith machine squat, or more sets of leg press'
        },
        {
          id: 'back-extension', img: 'hyperextensions', imgNote: '', replaces: 'Deadlifts (hip hinge)',
          primary: ['lowerBack', 'glutes'], secondary: ['hamstrings'],
          name: 'Back extension (45° bench)', muscles: 'Glutes · hamstrings · lower back',
          sets: 3, reps: '8–12', rest: '90 s', heavy: { sets: 3, reps: '6–10', rest: '2 min' },
          setup: ['Pad just below your hip bones, heels under the rollers.', 'Arms crossed on your chest.'],
          how: ['Hinge at the hips and lower your upper body slowly with a flat back.', 'Squeeze your glutes to rise until your body is in one straight line. Not further.'],
          tip: 'The safe machine version of the deadlift hinge. Start with body weight; later hold a plate to your chest.',
          alt: 'Seated back extension machine'
        },
        {
          id: 'leg-press', img: 'leg-press', imgNote: 'Shown on a 45° leg press. A seated (horizontal) leg press works the same way.', replaces: 'Leg press',
          primary: ['quads', 'glutes'], secondary: ['adductors', 'hamstrings'],
          name: 'Leg press', muscles: 'Thighs (quads) · glutes',
          sets: 3, reps: '8–12', rest: '2 min', heavy: HEAVY,
          setup: ['Feet shoulder-width apart in the middle of the plate.', 'Lower back pressed into the pad, hold the side handles.'],
          how: ['Lower the plate until your knees are bent to about 90°.', 'Push through your whole foot until your legs are almost straight. Don’t lock your knees.'],
          tip: 'If your lower back lifts off the pad at the bottom, don’t go so deep.',
          alt: 'Hack squat machine'
        },
        {
          id: 'leg-curl', img: 'seated-leg-curl', imgNote: '', replaces: 'Leg curls',
          primary: ['hamstrings'], secondary: ['calves'],
          name: 'Seated leg curl', muscles: 'Back of thighs (hamstrings)',
          sets: 3, reps: '8–12', rest: '90 s', heavy: HEAVY3,
          setup: ['Knees lined up with the machine’s pivot.', 'Roller just above your heels, thigh pad snug.'],
          how: ['Pull your heels down and back as far as is comfortable. Squeeze.', 'Return slowly until your legs are straight.'],
          tip: 'Lean slightly forward from the hips for a better stretch.',
          alt: 'Lying leg curl'
        },
        {
          id: 'calf-press', img: 'calves-press-on-leg-machine', imgNote: '', replaces: 'Calf raises',
          primary: ['calves'], secondary: [],
          name: 'Calf press on the leg press', muscles: 'Calves',
          sets: 3, reps: '12–15', rest: '60 s', heavy: { sets: 3, reps: '8–12', rest: '90 s' },
          setup: ['Legs almost straight, balls of your feet on the bottom edge of the plate.', 'Keep the safety catches engaged.'],
          how: ['Push the plate away with your toes as far as you can.', 'Let your heels come back for a good stretch.'],
          tip: 'Slow and full range beats heavy and bouncy.',
          alt: 'Seated or standing calf raise machine'
        }
      ]
    },
    {
      id: 'kb', tab: 'Kettlebell', kind: 'kb', name: 'Kettlebell', when: 'Home · e.g. Tuesday and Saturday', color: '#0f766e',
      focus: 'One full-body home session built around the swing · about 20–25 minutes',
      intro: 'Do the Warm-up tab first. Then do the 7 moves in a row (a circuit), rest 60–90 s, and repeat. Weeks 1–3: 3 rounds. Weeks 4–8: 4 rounds. After that: 5 rounds, or as many rounds as you can in 20 minutes with good form. Stop each set with 2–3 reps left in the tank.',
      unit: 'moves', time: '≈ 20–25 min', rounds: true,
      finisher: 'Bell size: start with 12 kg for the deadlift, swing, squat and row. If pressing 12 kg overhead is too hard, use 8 kg for the press. Move up to 16 kg when 15 swings feel easy.',
      exercises: [
        { id: 'kb-deadlift', img: 'kb-deadlift', imgNote: "The end photo shows one hand. Use both hands on the handle.", photo: true, primary: ["glutes", "hamstrings"], secondary: ["lowerBack", "quads", "forearms"],
          name: "Kettlebell deadlift", muscles: "Glutes \u00b7 hamstrings \u00b7 back", sets: 3, reps: "8", rest: 'circuit',
          setup: ["Bell on the floor between your feet, feet hip-width."], how: ["Push your hips back, flat back, and grab the handle with both hands.", "Drive through your feet and stand tall, squeezing your glutes. Lower it the same way."], tip: "This teaches the hip hinge, the movement behind the swing. Always do it first.", alt: "" },
        { id: 'kb-swing', img: 'kb-swing', single: 'Bottom of the swing: the hike', imgNote: "Top of the swing (no accurate photo, so none shown): you stand tall and straight like a plank, arms straight, bell floating at chest height. The photo shows one hand; beginners use both.", photo: true, primary: ["glutes", "hamstrings"], secondary: ["lowerBack", "abs", "forearms", "frontDelt"],
          name: "Two-hand kettlebell swing", muscles: "Glutes \u00b7 hamstrings \u00b7 core \u00b7 heart and lungs", sets: 3, reps: "10", rest: 'circuit',
          setup: ["Bell about a foot in front of you. Hinge and grab it with both hands."], how: ["Hike the bell back between your legs like a football snap.", "Snap your hips forward and squeeze your glutes hard. The bell floats up to chest height; your arms just guide it.", "Let it fall back, hinge to catch it, and go straight into the next rep. Park it on the floor at the end."], tip: "It\u2019s a hip snap, not a squat and not an arm lift. Breathe out sharply at the top. Weeks 1\u20132: do 5\u20136 good reps per round.", alt: "Kettlebell deadlift only, until the swing feels right" },
        { id: 'kb-goblet', img: 'kb-goblet', imgNote: "", photo: true, primary: ["quads", "glutes"], secondary: ["adductors", "abs"],
          name: "Goblet squat", muscles: "Thighs \u00b7 glutes \u00b7 core", sets: 3, reps: "8", rest: 'circuit',
          setup: ["Hold the bell by the horns (the sides of the handle) at your chest, elbows down."], how: ["Sit down between your heels, chest up, as low as is comfortable.", "Stand up, pushing through your whole foot."], tip: "The bell in front helps you stay upright. Elbows brush the inside of your knees at the bottom.", alt: "" },
        { id: 'kb-row', img: 'kb-row', imgNote: "", photo: true, primary: ["lats", "midBack"], secondary: ["biceps", "rearDelt"],
          name: "One-arm kettlebell row", muscles: "Back \u00b7 biceps", sets: 3, reps: "8 each arm", rest: 'circuit',
          setup: ["Staggered stance, one hand on your knee or a chair, flat back, bell in the other hand."], how: ["Pull the bell to your hip, elbow close to your body.", "Lower it until your arm is straight. Do all reps, then switch."], tip: "Keep your shoulders square. Don\u2019t twist to lift it.", alt: "" },
        { id: 'kb-press', img: 'kb-press', imgNote: "", photo: true, primary: ["frontDelt", "sideDelt"], secondary: ["triceps", "abs", "traps"],
          name: "One-arm overhead press", muscles: "Shoulders \u00b7 triceps \u00b7 core", sets: 3, reps: "5 each arm", rest: 'circuit',
          setup: ["Bell at your shoulder (the rack), resting on the back of your forearm, wrist straight."], how: ["Squeeze your glutes and stomach, then press straight up until your arm is straight.", "Lower it back to your shoulder with control. Do all reps, then switch."], tip: "If the bell is too heavy to press, use a lighter one or press it bottom-up from a half-kneeling position.", alt: "" },
        { id: 'kb-lunge', img: 'rear-lunges-with-dumbbell', imgNote: "Drawing shows dumbbells. With a kettlebell, hold it at your chest.", photo: false, primary: ["quads", "glutes"], secondary: ["hamstrings", "calves"],
          name: "Reverse lunge", muscles: "Thighs \u00b7 glutes \u00b7 balance", sets: 3, reps: "6 each leg", rest: 'circuit',
          setup: ["Body weight first. Later hold the bell at your chest like the goblet squat."], how: ["Step back and lower your back knee towards the floor.", "Push through the front foot to stand. Alternate legs."], tip: "Hold a wall for balance if you need to.", alt: "Step-back to a chair: lighter on the knees" },
        { id: 'kb-pirate', img: 'kb-pirate', imgNote: "", photo: true, primary: ["obliques", "abs"], secondary: ["frontDelt", "sideDelt"],
          name: "Pirate ships", muscles: "Core (sides) \u00b7 shoulders", sets: 3, reps: "5 each side", rest: 'circuit',
          setup: ["Feet wider than shoulders. Hold the bell by the horns, arms straight up overhead."], how: ["Keeping your arms straight, lower the bell in a slow arc to one side, like a ship rocking.", "Swing it back over the top and down the other side."], tip: "A fun finisher for your core. Go slow and use a light bell, or use no bell at all to start.", alt: "Around-the-world: pass the bell around your waist, hand to hand" }
      ]
    }
  ]
};
