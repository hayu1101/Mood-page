const moodData = [
            {
                id: "sad",
                mood: "sad", 
                icon: "fa-sad-tear",
                label: "Sad",
                arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
                translation: "Do not be sad; indeed Allah is with us.",
                reference: "At-Tawbah 9:40"
            },
            {
                id: "stressed",
                mood: "stressed",
                icon: "fa-tired",
                label: "Stressed",
                arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
                translation: "Indeed, with hardship comes ease.",
                reference: "Ash-Sharh 94:6"
            },
            {
                id: "anxious",
                mood: "anxious",
                icon: "fa-flushed", 
                label: "Anxious",
                arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
                translation: "Surely in the remembrance of Allah do hearts find rest.",
                reference: "Ar-Ra'd 13:28"
            },
            {
                id: "worried",
                mood: "worried",
                icon: "fa-frown",
                label: "Worried",
                arabic: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ",
                translation: "Whoever relies upon Allah  He is sufficient for them.",
                reference: "At-Talaq 65:3"
            },
            {
                id: "overwhelmed",
                mood: "overwhelmed",
                icon: "fa-dizzy",
                label: "Overwhelmed",
                arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
                translation: "Allah does not burden a soul beyond what it can bear.",
                reference: "Al-Baqarah 2:286"
            },
            {
                id: "patient",
                mood: "patient",
                icon: "fa-hourglass-half",
                label: "Need Patience",
                arabic: "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ",
                translation: "Be patient, and your patience is only through Allah.",
                reference: "An-Nahl 16:127"
            },
            {
                id: "grateful",
                mood: "grateful",
                icon: "fa-grin-stars",
                label: "Grateful", 
                arabic: "وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ",
                translation: "And proclaim the blessings of your Lord.",
                reference: "Ad-Duha 93:11"
            },
            {
                id: "thankful",
                mood: "thankful",
                icon: "fa-hands-praying",
                label: "Thankful",
                arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
                translation: "If you are grateful, I will surely increase you.",
                reference: "Ibrahim 14:7"
            },
            {
                id: "regretful",
                mood: "regretful",
                icon: "fa-heart-crack",
                label: "Regretful",
                arabic: "إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا",
                translation: "Indeed, Allah forgives all sins.",
                reference: "Az-Zumar 39:53"
            },
            {
                id: "repentant",
                mood: "repentant",
                icon: "fa-hand-holding-heart",
                label: "Seeking Forgiveness",
                arabic: "وَاسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ",
                translation: "Seek your Lord's forgiveness, then turn to Him in repentance.",
                reference: "Hud 11:52"
            },
            {
                id: "abandoned",
                mood: "abandoned",
                icon: "fa-user-alone",
                label: "Feeling Alone",
                arabic: "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى",
                translation: "Your Lord has not abandoned you, nor hated you.",
                reference: "Ad-Duha 93:3"
            },
            {
                id: "lonely",
                mood: "lonely",
                icon: "fa-cloud",
                label: "Lonely",
                arabic: "إِنِّي مَعَكُمَا أَسْمَعُ وَأَرَى",
                translation: "I am with you both; I hear and I see.",
                reference: "Ta-Ha 20:46"
            },
            {
                id: "angry",
                mood: "angry",
                icon: "fa-angry",
                label: "Angry",
                arabic: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ",
                translation: "Those who control their anger and forgive people.",
                reference: "Aal-Imran 3:134"
            },
            {
                id: "frustrated",
                mood: "frustrated",
                icon: "fa-face-rolling-eyes",
                label: "Frustrated",
                arabic: "ادْفَعْ بِالَّتِي هِيَ أَحْسَنُ",
                translation: "Respond with what is better.",
                reference: "Fussilat 41:34"
            },
            {
                id: "confused",
                mood: "confused",
                icon: "fa-question",
                label: "Confused",
                arabic: "وَمَن يَهْدِ اللَّهُ فَمَا لَهُ مِن مُّضِلٍّ",
                translation: "Whoever Allah guides, none can mislead.",
                reference: "Az-Zumar 39:37"
            },
            {
                id: "hopeful",
                mood: "hopeful",
                icon: "fa-smile-beam",
                label: "Hopeful",
                arabic: "وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ",
                translation: "Perhaps you dislike something that is good for you.",
                reference: "Al-Baqarah 2:216"
            },
            {
                id: "tired",
                mood: "tired",
                icon: "fa-bed",
                label: "Tired",
                arabic: "فَإِذَا فَرَغْتَ فَانصَبْ",
                translation: "So when you finish your tasks, stand up (in worship and effort).",
                reference: "Ash-Sharh 94:7"
            },
            {
                id: "hardworking",
                mood: "hardworking",
                icon: "fa-hands-bubbles",
                label: "Working Hard",
                arabic: "إِنَّ سَعْيَكُمْ لَشَتَّى",
                translation: "Surely your efforts are diverse.",
                reference: "Al-Layl 92:4"
            },
            {
                id: "uncertain",
                mood: "uncertain",
                icon: "fa-eye",
                label: "Uncertain Future",
                arabic: "وَمَا تَدْرِي نَفْسٌ مَّاذَا تَكْسِبُ غَدًا",
                translation: "No soul knows what tomorrow will bring.",
                reference: "Luqman 31:34"
            },
            {
                id: "needy",
                mood: "needy",
                icon: "fa-pray",
                label: "In Need",
                arabic: "رَبِّي لَا تَذَرْنِي فَرْدًا",
                translation: "My Lord, do not leave me alone.",
                reference: "Maryam 19:5"
            }
        ];

        
        const moodGrid = document.getElementById('moodGrid');
        const verseDisplay = document.getElementById('verseDisplay');
        const verseArabic = document.getElementById('verseArabic');
        const verseTranslation = document.getElementById('verseTranslation');
        const verseReference = document.getElementById('verseReference');
        const actionButtons = document.getElementById('actionButtons');
        const saveFavoriteBtn = document.getElementById('saveFavoriteBtn');
        const shareVerseBtn = document.getElementById('shareVerseBtn');

        const saveModal = document.getElementById('saveModal');
        const errorModal = document.getElementById('errorModal');
        const saveModalMessage = document.getElementById('saveModalMessage');
        const modalOkBtn = document.getElementById('modalOkBtn');
        const modalViewFavoritesBtn = document.getElementById('modalViewFavoritesBtn');
        const errorModalOkBtn = document.getElementById('errorModalOkBtn');
        let selectedMood = null;
        let currentVerse = null;
        function initializeMoodPage() {
            renderMoodOptions();
            setupEventListeners();
        }
        function renderMoodOptions() {
            moodData.forEach((mood, index) => {
                const moodOption = document.createElement('div');
                moodOption.className = 'mood-option';
                moodOption.id = `mood-${mood.id}`;
                moodOption.setAttribute('data-mood', mood.mood);
                moodOption.setAttribute('data-index', index);
                moodOption.setAttribute('tabindex', '0');
                moodOption.setAttribute('role', 'button');
                moodOption.setAttribute('aria-label', `Select ${mood.label} mood`);
                
                moodOption.innerHTML = ` 
                    <i class="fas ${mood.icon} mood-icon"></i>
                    <span class="mood-label">${mood.label}</span>
                `;
                
                moodGrid.appendChild(moodOption);
            });
        }
        function setupEventListeners() {
            document.querySelectorAll('.mood-option').forEach(option => {
                option.addEventListener('click', handleMoodSelection);
                option.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        handleMoodSelection(e);
                    }
                });
            });
            
            saveFavoriteBtn.addEventListener('click', saveToFavorites);
            shareVerseBtn.addEventListener('click', shareVerse);
        
            modalOkBtn.addEventListener('click', closeSaveModal);
            modalViewFavoritesBtn.addEventListener('click', viewFavorites);
            errorModalOkBtn.addEventListener('click', closeErrorModal);
    
            saveModal.addEventListener('click', (e) => {
                if (e.target === saveModal) closeSaveModal();
            });
            errorModal.addEventListener('click', (e) => {
                if (e.target === errorModal) closeErrorModal();
            });
        }
        function handleMoodSelection(event) {
            const moodElement = event.currentTarget;
            const moodType = moodElement.getAttribute('data-mood');
            const moodIndex = moodElement.getAttribute('data-index');
            
            document.querySelectorAll('.mood-option').forEach(option => {
                option.classList.remove('selected');
                option.setAttribute('aria-selected', 'false');
            });
            

            moodElement.classList.add('selected');
            moodElement.setAttribute('aria-selected', 'true');
        
            const mood = moodData.find(m => m.mood === moodType);
            if (!mood) return;
            
            selectedMood = mood.mood;
            currentVerse = {
                arabic: mood.arabic,
                translation: mood.translation,
                reference: mood.reference,
                mood: mood.mood,
                moodId: mood.id,
                label: mood.label
            };
            
            displayVerse(mood);
        }
        function displayVerse(mood) {
            verseArabic.textContent = mood.arabic;
            verseTranslation.textContent = mood.translation;
            verseReference.textContent = mood.reference;
            
            verseDisplay.style.display = 'block';
            actionButtons.style.display = 'flex';
            
            verseDisplay.setAttribute('aria-live', 'polite');
            verseDisplay.setAttribute('aria-atomic', 'true');
        }
        function saveToFavorites() {
            if (!currentVerse) {
                showErrorModal();
                return;
            }
            
            saveFavoriteBtn.classList.add('loading');
            
            setTimeout(() => {
                saveFavoriteBtn.classList.remove('loading');
                showSaveModal();
            }, 500);
        }

        function shareVerse() {
            if (!currentVerse) {
                showErrorModal();
                return;
            }
            
        
        }
        function showSaveModal() {
            saveModalMessage.textContent = `"${currentVerse.translation}" - ${currentVerse.reference} has been saved to your favorites.`;
            saveModal.style.display = 'flex';
        }

        function closeSaveModal() {
            saveModal.style.display = 'none';
        }
        function showErrorModal() {
            errorModal.style.display = 'flex';
        }

        function closeErrorModal() {
            errorModal.style.display = 'none';
        }


        function viewFavorites() {
            closeSaveModal();
        }
        document.addEventListener('DOMContentLoaded', () => {
            try {
                initializeMoodPage();
            } catch (error) {
                console.error('Mood page error:', error);
            }
        });
