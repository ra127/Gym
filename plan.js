/* The training plan. Edit this file to change exercises, sets or reps. */
window.GYM_PLAN = {
  days: [
    {
      id: 'push', name: 'Push', when: 'Day 1 · e.g. Monday', color: '#ea580c',
      focus: 'Chest, shoulders, triceps',
      warmup: '5–8 min easy bike or cross-trainer, then 1 light set of the chest press.',
      finisher: '15–20 min incline walk on the treadmill (incline 6–10 %, 4.5–5.5 km/h). You should be able to talk in short sentences.',
      exercises: [
        {
          id: 'chest-press', img: 'machine-bench-press', imgNote: "", primary: ["chest"], secondary: ["frontDelt", "triceps"], name: 'Seated chest press', muscles: 'Chest · front shoulders · triceps',
          sets: 3, reps: '10–12', rest: '90 s',
          setup: ['Set the seat so the handles line up with the middle of your chest.', 'Feet flat, back and head against the pad.'],
          how: ['Push the handles forward until your arms are almost straight. Don’t lock your elbows.', 'Bring them back slowly (2–3 s) until you feel a light stretch across your chest.'],
          tip: 'Keep your shoulders down and back. Breathe out as you push.',
          alt: 'Cable chest press or incline chest press machine'
        },
        {
          id: 'shoulder-press', img: 'seated-shoulder-press-machine', imgNote: "", primary: ["frontDelt", "sideDelt"], secondary: ["triceps", "traps"], name: 'Machine shoulder press', muscles: 'Shoulders · triceps',
          sets: 3, reps: '10–12', rest: '90 s',
          setup: ['Set the seat so the handles start at shoulder height.', 'Back flat on the pad.'],
          how: ['Press the handles up until your arms are almost straight.', 'Lower slowly back to shoulder height.'],
          tip: 'Don’t arch your lower back off the pad. If it arches, the weight is too heavy.',
          alt: 'Smith machine seated press (light) or cable shoulder press'
        },
        {
          id: 'pec-deck', img: 'butterfly-machine', imgNote: "", primary: ["chest"], secondary: ["frontDelt"], name: 'Pec deck (machine fly)', muscles: 'Chest',
          sets: 2, reps: '12–15', rest: '60 s',
          setup: ['Set the seat so the handles or pads are at chest height.', 'Keep a soft bend in your elbows the whole time.'],
          how: ['Bring your arms together in front of you in a wide “hugging” arc. Squeeze for 1 s.', 'Open slowly until you feel a mild stretch. Don’t let the weight pull your arms back.'],
          tip: 'Think “elbows together”, not “hands together”.',
          alt: 'Cable fly (cable crossover)'
        },
        {
          id: 'lateral-raise', primary: ["sideDelt"], secondary: ["traps"], name: 'Machine lateral raise', muscles: 'Side shoulders',
          sets: 2, reps: '12–15', rest: '60 s',
          setup: ['Pads on the outside of your upper arms.', 'Line your shoulder up with the machine’s pivot.'],
          how: ['Raise your arms out to the side up to shoulder height. Pause.', 'Lower slowly over 2–3 s.'],
          tip: 'Lead with your elbows and don’t shrug your shoulders up to your ears.',
          alt: 'Cable lateral raise, one arm at a time'
        },
        {
          id: 'triceps-pushdown', img: 'triceps-pushdown-with-rope-and-cable', imgNote: "", primary: ["triceps"], secondary: ["forearms"], name: 'Cable triceps pushdown', muscles: 'Triceps',
          sets: 2, reps: '12–15', rest: '60 s',
          setup: ['Pulley at the top, rope or straight bar.', 'Stand close, slight forward lean, elbows pinned to your sides.'],
          how: ['Push down until your arms are straight. With a rope, spread it apart at the bottom.', 'Let it come back up slowly until your forearms are about level.'],
          tip: 'Only your forearms move. If your body swings, go lighter.',
          alt: 'Seated dip machine'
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
          id: 'lat-pulldown', img: 'wide-grip-lat-pull-down', imgNote: "", primary: ["lats"], secondary: ["biceps", "midBack", "rearDelt"], name: 'Lat pulldown', muscles: 'Back (lats) · biceps',
          sets: 3, reps: '10–12', rest: '90 s',
          setup: ['Thigh pad snug on your legs.', 'Grip the bar a little wider than your shoulders.'],
          how: ['Lean back slightly and pull the bar to your upper chest by driving your elbows down.', 'Let it rise slowly until your arms are straight.'],
          tip: 'Pull to the front, never behind your neck. Chest up.',
          alt: 'Assisted pull-up machine'
        },
        {
          id: 'seated-row', img: 'seated-cable-rows', imgNote: "Shown on the cable row. The row machine with a chest pad works the same way.", primary: ["midBack", "lats"], secondary: ["rearDelt", "biceps", "traps"], name: 'Seated row (machine)', muscles: 'Upper back · lats · biceps',
          sets: 3, reps: '10–12', rest: '90 s',
          setup: ['Chest against the pad, seat set so handles are at chest height.', 'Arms straight at the start.'],
          how: ['Pull the handles towards your lower ribs and squeeze your shoulder blades together.', 'Return slowly and let your shoulders reach forward a little.'],
          tip: 'Keep your chest on the pad. Don’t throw your body back to move the weight.',
          alt: 'Seated cable row with a V-handle'
        },
        {
          id: 'reverse-pec-deck', img: 'butterfly-machine', imgNote: "Same machine as the pec deck. Sit facing the pad and push the handles backwards.", primary: ["rearDelt"], secondary: ["midBack", "traps"], name: 'Reverse pec deck', muscles: 'Rear shoulders · upper back',
          sets: 2, reps: '12–15', rest: '60 s',
          setup: ['Sit facing the pad (same machine as the pec deck).', 'Handles at shoulder height, arms almost straight.'],
          how: ['Open your arms out and back in a wide arc until they are in line with your body.', 'Return slowly.'],
          tip: 'Use a light weight and move slowly. This is a small muscle.',
          alt: 'Cable face pull with a rope'
        },
        {
          id: 'biceps-curl', img: 'bicep-curl-with-machine', imgNote: "", primary: ["biceps"], secondary: ["forearms"], name: 'Machine biceps curl', muscles: 'Biceps',
          sets: 2, reps: '12–15', rest: '60 s',
          setup: ['Upper arms flat on the pad, armpits snug against its top.', 'Elbows lined up with the machine’s pivot.'],
          how: ['Curl the handles up and squeeze.', 'Lower all the way down, slowly.'],
          tip: 'Keep your upper arms on the pad. No swinging.',
          alt: 'Cable curl with a straight bar'
        },
        {
          id: 'back-extension', img: 'hyperextensions', imgNote: "", primary: ["lowerBack", "glutes"], secondary: ["hamstrings"], name: 'Back extension (45° bench)', muscles: 'Lower back · glutes · hamstrings',
          sets: 2, reps: '12', rest: '60 s',
          setup: ['Pad just below your hip bones, heels under the rollers.', 'Arms crossed on your chest.'],
          how: ['Lower your upper body slowly with a flat back.', 'Rise until your body is in one straight line. Not further.'],
          tip: 'Start with body weight only. Later you can hold a small plate.',
          alt: 'Seated back extension machine'
        }
      ]
    },
    {
      id: 'legs', name: 'Legs', when: 'Day 3 · e.g. Friday', color: '#16a34a',
      focus: 'Thighs, glutes, calves, core',
      warmup: '5–8 min easy bike, then 1 light set of the leg press.',
      finisher: '10–15 min easy bike or walk to cool down.',
      exercises: [
        {
          id: 'leg-press', img: 'leg-press', imgNote: "Shown on a 45\u00b0 leg press. A seated (horizontal) leg press works the same way.", primary: ["quads", "glutes"], secondary: ["adductors", "hamstrings"], name: 'Leg press', muscles: 'Thighs (quads) · glutes',
          sets: 3, reps: '10–12', rest: '2 min',
          setup: ['Feet shoulder-width apart in the middle of the plate.', 'Lower back pressed into the pad, hold the side handles.'],
          how: ['Lower the plate until your knees are bent to about 90°.', 'Push through your whole foot until your legs are almost straight. Don’t lock your knees.'],
          tip: 'If your lower back lifts off the pad at the bottom, don’t go so deep.',
          alt: 'Hack squat machine'
        },
        {
          id: 'leg-curl', img: 'seated-leg-curl', imgNote: "", primary: ["hamstrings"], secondary: ["calves"], name: 'Seated leg curl', muscles: 'Back of thighs (hamstrings)',
          sets: 3, reps: '10–12', rest: '90 s',
          setup: ['Knees lined up with the machine’s pivot.', 'Roller just above your heels, thigh pad snug.'],
          how: ['Pull your heels down and back as far as is comfortable. Squeeze.', 'Return slowly until your legs are straight.'],
          tip: 'Lean slightly forward from the hips for a better stretch.',
          alt: 'Lying leg curl'
        },
        {
          id: 'leg-extension', img: 'leg-extensions', imgNote: "", primary: ["quads"], secondary: [], name: 'Leg extension', muscles: 'Front of thighs (quads)',
          sets: 2, reps: '12–15', rest: '60–90 s',
          setup: ['Knees lined up with the machine’s pivot.', 'Roller on your lower shins, just above the ankles.'],
          how: ['Straighten your legs. Pause for 1 s at the top.', 'Lower slowly.'],
          tip: 'Hold the side handles and keep your hips on the seat.',
          alt: 'One leg at a time on the same machine'
        },
        {
          id: 'calf-press', img: 'calves-press-on-leg-machine', imgNote: "", primary: ["calves"], secondary: [], name: 'Calf press on the leg press', muscles: 'Calves',
          sets: 2, reps: '15', rest: '60 s',
          setup: ['Legs almost straight, balls of your feet on the bottom edge of the plate.', 'Keep the safety catches engaged.'],
          how: ['Push the plate away with your toes as far as you can.', 'Let your heels come back for a good stretch.'],
          tip: 'Slow and full range beats heavy and bouncy.',
          alt: 'Seated or standing calf raise machine'
        },
        {
          id: 'ab-crunch', img: 'seated-ab-crunch-with-cable', imgNote: "Shown as a cable crunch. The ab crunch machine uses the same curl-down movement.", primary: ["abs"], secondary: ["obliques"], name: 'Ab crunch machine', muscles: 'Abs',
          sets: 2, reps: '12–15', rest: '60 s',
          setup: ['Seat set so the pads sit on your upper chest or the handles are by your shoulders.'],
          how: ['Curl your ribs down towards your hips and breathe out.', 'Return slowly without letting the weight drop.'],
          tip: 'Move from your stomach, not by pulling with your arms.',
          alt: 'Kneeling cable crunch'
        }
      ]
    }
  ]
};
