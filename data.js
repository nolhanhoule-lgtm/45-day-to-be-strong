const initialData = {
    user: {
        username: 'Nolhan',
        coins: 150,
        level: 12,
        xp: 450,
        avatar: null,
        badges: [],
        inventory: []
    },
    exercises: [
        { id: 1, name: 'Développé Couché', muscles: ['Pectoraux', 'Triceps'], difficulty: 'Medium', equipment: 'Barre' },
        { id: 2, name: 'Squat', muscles: ['Quadriceps', 'Fessiers'], difficulty: 'Hard', equipment: 'Barre' },
        { id: 3, name: 'Tractions', muscles: ['Dos', 'Biceps'], difficulty: 'Hard', equipment: 'Barre' },
        { id: 4, name: 'Presse à cuisses', muscles: ['Quadriceps'], difficulty: 'Easy', equipment: 'Machine' },
        { id: 5, name: 'Curl Biceps', muscles: ['Biceps'], difficulty: 'Easy', equipment: 'Haltères' },
        { id: 6, name: 'Dips', muscles: ['Triceps', 'Pectoraux'], difficulty: 'Medium', equipment: 'Barre' }
    ],
    warmups: {
        'Push': [
            { name: 'Rotations épaules', duration: '2 min', reps: '15', instruction: 'Faire des cercles avec les bras' },
            { name: 'Pompes légères', duration: '3 min', reps: '12', instruction: 'Focus sur l\'amplitude' },
            { name: 'Échauffement Pectoraux', duration: '5 min', reps: '10', instruction: 'Barre légère, 50% de la charge max' }
        ],
        'Pull': [
            { name: 'Mobilisation scapulaire', duration: '2 min', reps: '15', instruction: 'Mouvements contrôlés' },
            { name: 'Tirage élastique', duration: '3 min', reps: '15', instruction: 'Activation du grand dorsal' },
            { name: 'Rowing léger', duration: '5 min', reps: '10', instruction: 'Charge légère' }
        ],
        'Legs': [
            { name: 'Squats sans poids', duration: '3 min', reps: '20', instruction: 'Focus sur la profondeur' },
            { name: 'Fentes dynamiques', duration: '3 min', reps: '12/jambe', instruction: 'Équilibre et mobilité' },
            { name: 'Presse légère', duration: '5 min', reps: '12', instruction: 'Montée en charge progressive' }
        ],
        'General': [
            { name: 'Jumping Jacks', duration: '3 min', reps: '30', instruction: 'Augmenter le rythme cardiaque' },
            { name: 'Rotation hanches', duration: '2 min', reps: '10/côté', instruction: 'Mobiliser les hanches' }
        ]
    },
    weekDays: [
        { name: 'Lundi', date: '12', sessions: [{name: 'Push A'}] },
        { name: 'Mardi', date: '13', sessions: [{name: 'Pull A'}] },
        { name: 'Mercredi', date: '14', sessions: [] },
        { name: 'Jeudi', date: '15', sessions: [{name: 'Legs A'}] },
        { name: 'Vendredi', date: '16', sessions: [] },
        { name: 'Samedi', date: '17', sessions: [] },
        { name: 'Dimanche', date: '18', sessions: [] }
    ],
    stats: {
        weeklySessions: 4,
        totalVolume: 12450,
        history: [
            { id: 101, exercise: 'Développé Couché', weight: 45, reps: 10, date: '2023-10-20' },
            { id: 102, exercise: 'Squat', weight: 80, reps: 8, date: '2023-10-21' }
        ]
    },
    communityUsers: [
        { id: 1, username: 'IronMax', level: 45, pr: '140kg Bench' },
        { id: 2, username: 'FlexKing', level: 22, pr: '110kg' },
        { id: 3, username: 'PowerLilly', level: 38, pr: '90kg' }
    ],
    shopItems: [
        { id: 1, name: 'Cadre Or', price: 100, type: 'frame' },
        { id: 2, name: 'Aura de Feu', price: 250, type: 'aura' },
        { id: 3, name: 'Badge MVP', price: 500, type: 'badge' },
        { id: 4, name: 'Thème Néon', price: 150, type: 'theme' }
    ]
};
