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
      focus: 'Standing, no equipment: loosen every joint and raise your heart rate',
      intro: 'Eight easy moves, all standing, no equipment. Go straight from one to the next. Put on a song you like: the whole thing takes about two songs.',
      unit: 'moves', time: '≈ 5 min',
      finisher: 'Then start your session with one light set (about half your working weight) of the first exercise.',
      exercises: [
        { id: 'w-jog', img: 'wu-butt-kick', imgNote: '', photo: true, primary: ["calves", "quads"], secondary: ["hamstrings"],
          name: "Easy jog on the spot", muscles: "Heart and lungs \u00b7 legs", sets: 1, reps: "45 s", rest: '—', nolog: true,
          setup: [], how: ["Jog gently on the spot, lifting your heels towards your bum.", "Swing your arms loosely. Too much? Just march with high knees."], tip: "Go at a pace where you can still talk.", alt: '' },
        { id: 'w-arm-circles', img: 'wu-arm-circles', imgNote: '', photo: true, primary: ["sideDelt", "frontDelt"], secondary: ["traps"],
          name: "Arm circles", muscles: "Shoulders", sets: 1, reps: "20 s", rest: '—', nolog: true,
          setup: [], how: ["Arms straight out to the sides at shoulder height.", "Make small circles forwards, growing bigger, then switch direction (about 20 s each way)."], tip: "Wakes up your shoulders before any pressing or pulling.", alt: '' },
        { id: 'w-shoulder-rolls', img: 'wu-shoulder-rolls', imgNote: '', photo: true, primary: ["traps"], secondary: ["rearDelt"],
          name: "Shoulder rolls", muscles: "Upper back \u00b7 neck", sets: 1, reps: "10 each way", rest: '—', nolog: true,
          setup: [], how: ["Arms relaxed by your sides.", "Roll your shoulders up, back and down in big slow circles, then forwards."], tip: "Breathe out as the shoulders drop.", alt: '' },
        { id: 'w-hip-circles', img: 'wu-hip-circles', imgNote: '', photo: true, primary: ["glutes", "adductors"], secondary: ["abs"],
          name: "Standing hip circles", muscles: "Hips \u00b7 glutes", sets: 1, reps: "5 per leg", rest: '—', nolog: true,
          setup: [], how: ["Hold a wall or chair with one hand. Lift one knee to hip height.", "Draw a big circle outwards with the knee, then inwards. Switch legs."], tip: "Opens up the hips for squats and the leg press.", alt: '' },
        { id: 'w-knee-circles', img: 'wu-knee-circles', imgNote: '', photo: true, primary: ["quads"], secondary: ["calves"],
          name: "Knee circles", muscles: "Knees \u00b7 ankles", sets: 1, reps: "10 each way", rest: '—', nolog: true,
          setup: [], how: ["Feet together, knees slightly bent, hands resting just above your knees.", "Make slow circles with both knees together, then reverse."], tip: "Small, gentle circles. No pain.", alt: '' },
        { id: 'w-squat', img: 'wu-squat', imgNote: '', photo: true, primary: ["quads", "glutes"], secondary: ["adductors", "hamstrings"],
          name: "Bodyweight squat", muscles: "Thighs \u00b7 glutes", sets: 1, reps: "10", rest: '—', nolog: true,
          setup: [], how: ["Feet shoulder-width, hands behind your head or arms out in front.", "Sit back and down as far as is comfortable, then stand up tall."], tip: "Go only as low as feels easy. Depth comes with time.", alt: '' },
        { id: 'w-reach', img: 'wu-toe-touch', imgNote: '', photo: true, primary: ["hamstrings"], secondary: ["lowerBack", "glutes"],
          name: "Reach for your toes", muscles: "Hamstrings \u00b7 lower back", sets: 1, reps: "8", rest: '—', nolog: true,
          setup: [], how: ["Stand tall with soft knees.", "Slowly reach your hands down your legs as far as is comfortable, then roll back up."], tip: "Bend your knees as much as you need to. Touching your toes isn\u2019t the goal.", alt: '' },
        { id: 'w-side-step', img: 'wu-side-step', imgNote: '', photo: true, primary: ["adductors", "glutes"], secondary: ["calves", "quads"],
          name: "Side shuffle", muscles: "Hips \u00b7 legs \u00b7 heart rate", sets: 1, reps: "20 s", rest: '—', nolog: true,
          setup: [], how: ["Stand slightly crouched, feet apart.", "Step quickly sideways across the room, then shuffle back the other way (about 20 s each direction)."], tip: "Light and bouncy. Have fun with it. This last one gets your heart going.", alt: '' }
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
      id: 'kb-a', tab: 'KB 1', kind: 'kb', name: 'Kettlebell 1', when: 'Home · e.g. Tuesday', color: '#0f766e',
      focus: 'Squat and press · whole body in about 20 minutes',
      intro: 'Do the Warm-up tab first. Then go through all five moves in a row (a circuit), rest 60–90 s, and repeat for 3 rounds. Stop each set with 2–3 reps left in the tank.',
      unit: 'moves', time: '≈ 20–25 min', rounds: true,
      finisher: 'Finish with a 10–20 min walk if you have time.',
      exercises: [
        { id: 'kb-sumo-squat', img: 'pile-squat-with-dumbbell', imgNote: 'Drawing shows a dumbbell. Hold the kettlebell by its handle the same way.', primary: ['quads', 'glutes', 'adductors'], secondary: ['hamstrings'],
          name: 'Kettlebell sumo squat', muscles: 'Thighs · glutes · inner thighs', sets: 3, reps: '10', rest: 'circuit',
          setup: ['Feet wider than shoulders, toes turned out. Hold the kettlebell by the handle with both hands, arms hanging.'],
          how: ['Sit straight down between your heels, chest up, until the bell nearly touches the floor.', 'Stand up and squeeze your glutes.'],
          tip: 'Knees follow the direction of your toes.', alt: 'Goblet squat: hold the bell at your chest' },
        { id: 'kb-deadlift', img: 'dumbbell-dead-lifts', imgNote: 'Drawing shows two dumbbells. With a kettlebell, place it between your feet and hold the handle with both hands.', primary: ['glutes', 'hamstrings'], secondary: ['lowerBack', 'quads', 'forearms'],
          name: 'Kettlebell deadlift', muscles: 'Glutes · hamstrings · back', sets: 3, reps: '10', rest: 'circuit',
          setup: ['Kettlebell on the floor between your feet, feet hip-width.'],
          how: ['Hinge at the hips with a flat back and grab the handle.', 'Push the floor away and stand tall. Lower it back down the same way.'],
          tip: 'Master this before ever trying kettlebell swings.', alt: '' },
        { id: 'kb-press', img: 'one-arm-dumbbell-shoulder-press', imgNote: 'Drawing shows a dumbbell. With a kettlebell, the bell rests on the back of your forearm.', primary: ['frontDelt', 'sideDelt'], secondary: ['triceps', 'abs'],
          name: 'One-arm kettlebell press', muscles: 'Shoulders · triceps · core', sets: 3, reps: '6–8 each arm', rest: 'circuit',
          setup: ['Hold the bell at your shoulder, elbow tucked in, standing tall.'],
          how: ['Press it straight up until your arm is straight.', 'Lower it back to your shoulder with control.'],
          tip: 'Squeeze your glutes and stomach so you don’t lean back. Use a lighter bell if needed.', alt: 'Do it seated on a chair' },
        { id: 'kb-lunge', img: 'rear-lunges-with-dumbbell', imgNote: 'Start with body weight. Later hold the kettlebell at your chest.', primary: ['quads', 'glutes'], secondary: ['hamstrings', 'calves'],
          name: 'Reverse lunge', muscles: 'Thighs · glutes · balance', sets: 3, reps: '6 each leg', rest: 'circuit',
          setup: ['Stand tall. Hold a wall or chair for balance if you need to.'],
          how: ['Step back and lower your back knee towards the floor.', 'Push through the front foot to stand. Alternate legs.'],
          tip: 'Keep your front knee over your foot.', alt: 'Step-ups onto a low step' },
        { id: 'kb-side-plank', img: 'side-plank', imgNote: '', primary: ['obliques', 'abs'], secondary: ['glutes', 'sideDelt'],
          name: 'Side plank', muscles: 'Core (sides) · shoulders', sets: 3, reps: '20–30 s each side', rest: 'circuit',
          setup: ['Lie on your side, elbow under your shoulder.'],
          how: ['Lift your hips so your body is in a straight line.', 'Hold, breathing normally. Switch sides.'],
          tip: 'Too hard? Keep your bottom knee on the floor.', alt: 'Front plank on elbows' }
      ]
    },
    {
      id: 'kb-b', tab: 'KB 2', kind: 'kb', name: 'Kettlebell 2', when: 'Home · e.g. Saturday', color: '#0e7490',
      focus: 'Hinge and row · whole body in about 20 minutes',
      intro: 'Do the Warm-up tab first. Then go through all five moves in a row, rest 60–90 s, and repeat for 3 rounds. Stop each set with 2–3 reps left in the tank.',
      unit: 'moves', time: '≈ 20–25 min', rounds: true,
      finisher: 'Finish with a 10–20 min walk if you have time.',
      exercises: [
        { id: 'kb-rdl', img: 'romanian-dead-lift', imgNote: 'Drawing shows a bar. With a kettlebell, hold the handle with both hands in front of your thighs.', primary: ['hamstrings', 'glutes'], secondary: ['lowerBack', 'forearms'],
          name: 'Kettlebell Romanian deadlift', muscles: 'Hamstrings · glutes · lower back', sets: 3, reps: '10', rest: 'circuit',
          setup: ['Stand holding the bell in front of your thighs, knees soft.'],
          how: ['Push your hips back and slide the bell down your legs to just below your knees, back flat.', 'Squeeze your glutes to stand tall.'],
          tip: 'The bell stays close to your legs the whole time.', alt: '' },
        { id: 'kb-row', img: 'rear-deltoid-row-dumbbell', imgNote: 'Drawing shows a dumbbell and a bench. At home, use a chair or the sofa for support.', primary: ['lats', 'midBack'], secondary: ['biceps', 'rearDelt'],
          name: 'One-arm kettlebell row', muscles: 'Back · biceps', sets: 3, reps: '10 each arm', rest: 'circuit',
          setup: ['One hand and knee on a chair or bench, back flat, bell in the other hand.'],
          how: ['Pull the bell to your hip, elbow close to your body.', 'Lower it slowly until your arm is straight.'],
          tip: 'Don’t twist your body to lift it.', alt: '' },
        { id: 'kb-floor-press', img: 'one-arm-barbell-floor-press', imgNote: 'Drawing shows a bar. With a kettlebell, hold it by the handle, bell resting on the back of your forearm.', primary: ['chest', 'triceps'], secondary: ['frontDelt'],
          name: 'One-arm kettlebell floor press', muscles: 'Chest · triceps · shoulders', sets: 3, reps: '8–10 each arm', rest: 'circuit',
          setup: ['Lie on your back, knees bent, upper arm on the floor, bell over your chest.'],
          how: ['Press the bell straight up until your arm is straight.', 'Lower until your elbow touches the floor.'],
          tip: 'The floor protects your shoulder by limiting how low you go.', alt: 'Push-ups on a bench or counter' },
        { id: 'kb-bridge', img: 'bridging', imgNote: 'Start with body weight. Later rest the kettlebell on your hips and hold it there.', primary: ['glutes'], secondary: ['hamstrings'],
          name: 'Glute bridge', muscles: 'Glutes · hamstrings', sets: 3, reps: '12–15', rest: 'circuit',
          setup: ['Lie on your back, knees bent, feet flat.'],
          how: ['Squeeze your glutes and lift your hips. Hold 1–2 s at the top.', 'Lower slowly.'],
          tip: 'Push through your heels.', alt: 'Single-leg bridge when it gets easy' },
        { id: 'kb-reverse-crunch', img: 'bent-knee-hip-raise', imgNote: '', primary: ['abs'], secondary: ['obliques'],
          name: 'Reverse crunch', muscles: 'Lower abs', sets: 3, reps: '10', rest: 'circuit',
          setup: ['Lie on your back, hands by your sides, knees bent and lifted.'],
          how: ['Curl your hips off the floor, bringing your knees towards your chest.', 'Lower slowly without your feet crashing down.'],
          tip: 'Slow beats fast here.', alt: 'Dead bug' }
      ]
    }
  ]
};
