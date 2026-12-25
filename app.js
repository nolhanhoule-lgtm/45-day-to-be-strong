const supabaseUrl = 'https://yrisimakcboaoakzerkf.supabase.co'; 
const supabaseKey = 'sb_publishable_fyK_t8SorQ055hH4ApfRSw_nYuhCoBT';

const supabase = supabase.createClient(supabaseUrl, supabaseKey);

const { createApp } = Vue;

createApp({
    data() {
        return {
            currentView: 'dashboard',
            user: null, 
            isAuthenticated: false, // FLAG CRUCIAL pour corriger le bug d'affichage
            authData: { email: '', password: '' },
            weekDays: JSON.parse(JSON.stringify(initialData.weekDays)),
            stats: JSON.parse(JSON.stringify(initialData.stats)),
            communityUsers: JSON.parse(JSON.stringify(initialData.communityUsers)),
            shopItems: JSON.parse(JSON.stringify(initialData.shopItems)),
            activeSession: { id: null, name: '', exercises: [] },
            activeWarmup: [],
            currentWarmupIdx: 0,
            isWarmedUp: false,
            allUsers: [],
            loading: true
        }
    },
    methods: {
        navClass(isActive) {
            return isActive ? 'text-indigo-500' : 'text-gray-400';
        },
        // AUTHENTIFICATION
        async handleAuth() {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: this.authData.email,
                password: this.authData.password
            });
            
            if (error) {
                alert("Erreur : " + error.message);
            } else {
                this.isAuthenticated = true;
                this.fetchUserProfile(data.user.id);
            }
        },
        async fetchUserProfile(userId) {
            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('id', userId)
                .single();
            
            if (data) {
                this.user = data;
                this.loading = false;
            }
        },
        async logout() {
            await supabase.auth.signOut();
            this.user = null;
            this.isAuthenticated = false;
            this.currentView = 'dashboard';
        },
        // PLANNING
        addNewSession() {
            const name = prompt("Nom de la séance :");
            if (name) {
                this.weekDays[1].sessions.push({name: name});
                this.saveData();
            }
        },
        removeSession(dayIndex, sessionIndex) {
            this.weekDays[dayIndex].sessions.splice(sessionIndex, 1);
            this.saveData();
        },
        // WORKOUT FLOW
        startWorkout(session) {
            if (!session) return;
            this.activeSession = {
                id: Date.now(),
                name: session.name,
                exercises: JSON.parse(JSON.stringify(initialData.exercises.slice(0,3)))
            };
            
            let type = 'General';
            if (session.name.includes('Push')) type = 'Push';
            if (session.name.includes('Pull')) type = 'Pull';
            if (session.name.includes('Legs')) type = 'Legs';
            
            this.activeWarmup = JSON.parse(JSON.stringify(initialData.warmups[type]));
            this.currentWarmupIdx = 0;
            this.isWarmedUp = false;
        },
        nextWarmupStep() {
            if (this.currentWarmupIdx < this.activeWarmup.length - 1) {
                this.currentWarmupIdx++;
            } else {
                this.isWarmedUp = true;
                alert("Échauffement terminé !");
            }
        },
        async completeSession() {
            if(confirm("Confirmer la fin de la séance et gagner 50 pièces ?")) {
                const { error } = await supabase
                    .from('profiles')
                    .update({ 
                        coins: this.user.coins + 50, 
                        xp: this.user.xp + 100 
                    })
                    .eq('id', this.user.id);

                if(!error) {
                    this.user.coins += 50;
                    this.user.xp += 100;
                    if(this.user.xp >= 1000) {
                        this.user.level++;
                        this.user.xp = 0;
                        alert("FÉLICITATIONS ! 🏆");
                    }
                    alert("Séance validée !");
                    this.resetSession();
                    this.saveData();
                }
            }
        },
        resetSession() {
            this.activeSession = { id: null, name: '', exercises: [] };
            this.activeWarmup = [];
            this.currentWarmupIdx = 0;
            this.isWarmedUp = false;
        },
        // SHOP
        async buyItem(item) {
            if (this.user.coins >= item.price) {
                const { error } = await supabase
                    .from('profiles')
                    .update({ coins: this.user.coins - item.price })
                    .eq('id', this.user.id);

                if(!error) {
                    this.user.coins -= item.price;
                    this.user.inventory.push(item.name);
                    alert(`Acquis : ${item.name}`);
                    this.saveData();
                }
            } else {
                alert("Pas assez de coins !");
            }
        },
        // ADMIN
        async fetchAllUsers() {
            const { data } = await supabase
                .from('profiles')
                .select('*');
            this.allUsers = data || [];
        },
        // PERSISTENCE
        saveData() {
            localStorage.setItem('strong45_full_data', JSON.stringify({
                user: this.user,
                weekDays: this.weekDays,
                stats: this.stats
            }));
        }
    },
    mounted() {
        // Vérification de session automatique au démarrage
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session) {
                this.isAuthenticated = true;
                this.fetchUserProfile(session.user.id);
            }
        });

        const saved = localStorage.getItem('strong45_full_data');
        if (saved) {
            const parsed = JSON.parse(saved);
            this.weekDays = parsed.weekDays;
            this.stats = parsed.stats;
        }

        this.fetchAllUsers();
    }
}).mount('#app');
