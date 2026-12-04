/* The training plan. Edit this file to change exercises, sets or reps.
   Structure follows the Huberman Lab push/pull/legs answer (Andrew Huberman, Jeff Cavaliere, Andy Galpin),
   with each free-weight lift swapped for its machine version.
   sets/reps/rest = moderate phase (default). heavy = heavier phase; moves without it keep moderate reps. */
const HEAVY = { sets: 4, reps: '4–8', rest: '2–3 min' };
const HEAVY3 = { sets: 3, reps: '4–8', rest: '2–3 min' };
window.GYM_PLAN = {
  days: [
    {
      id: 'push', name: 'Push', when: 'Day 1 · e.g. Monday', color: '#ea580c',
      focus: 'Chest, shoulders, triceps',
      warmup: '5–8 min easy bike or cross-trainer, then 1 light set of the chest press.',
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
      id: 'pull', name: 'Pull', when: 'Day 2 · e.g. Wednesday', color: '#2563eb',
      focus: 'Back, rear shoulders, biceps',
      warmup: '5–8 min easy rowing machine or bike, then 1 light set of the lat pulldown.',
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
          id: 'face-pull', img: 'lying-rear-lateral-raise', imgNote: 'Free-weight version: chest-down rear-delt raise with light dumbbells on an incline bench. It trains the same rear shoulders as the face pull.', replaces: 'Face pulls',
          primary: ['rearDelt'], secondary: ['midBack', 'traps'],
          name: 'Cable face pull', muscles: 'Rear shoulders · upper back',
          sets: 3, reps: '12–15', rest: '60 s',
          setup: ['Pulley at about face height with a rope.', 'Grip the rope with thumbs pointing back, step back so the weight lifts.'],
          how: ['Pull the rope towards your face, hands ending beside your ears, elbows high.', 'Return slowly with control.'],
          tip: 'A light weight and a pause at your face. This one keeps your shoulders healthy.',
          alt: 'Reverse pec deck, or the dumbbell rear-delt raise shown above'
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
      id: 'legs', name: 'Legs', when: 'Day 3 · e.g. Friday', color: '#16a34a',
      focus: 'Thighs, glutes, hamstrings, calves',
      warmup: '5–8 min easy bike, then 1 light set of the hack squat.',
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
    }
  ]
};
