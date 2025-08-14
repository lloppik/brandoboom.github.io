// Word Learning System Class
    class WordLearningSystem {
        constructor() {
            this.words = [
                { english: 'Hello', russian: 'Привет', transcription: '/həˈloʊ/', difficulty: 1 },
                { english: 'Goodbye', russian: 'До свидания', transcription: '/ˌɡʊdˈbaɪ/', difficulty: 1 },
                { english: 'Thank you', russian: 'Спасибо', transcription: '/ˈθæŋk juː/', difficulty: 1 },
                { english: 'Please', russian: 'Пожалуйста', transcription: '/pliːz/', difficulty: 1 },
                { english: 'Sorry', russian: 'Извините', transcription: '/ˈsɒri/', difficulty: 1 },
                { english: 'Yes', russian: 'Да', transcription: '/jes/', difficulty: 1 },
                { english: 'No', russian: 'Нет', transcription: '/nəʊ/', difficulty: 1 },
                { english: 'Water', russian: 'Вода', transcription: '/ˈwɔːtə/', difficulty: 2 },
                { english: 'Food', russian: 'Еда', transcription: '/fuːd/', difficulty: 2 },
                { english: 'House', russian: 'Дом', transcription: '/haʊs/', difficulty: 2 },
                { english: 'Car', russian: 'Машина', transcription: '/kɑː/', difficulty: 2 },
                { english: 'Book', russian: 'Книга', transcription: '/bʊk/', difficulty: 2 },
                { english: 'Time', russian: 'Время', transcription: '/taɪm/', difficulty: 2 },
                { english: 'Family', russian: 'Семья', transcription: '/ˈfæmɪli/', difficulty: 3 },
                { english: 'Beautiful', russian: 'Красивый', transcription: '/ˈbjuːtɪfʊl/', difficulty: 3 },
                { english: 'Important', russian: 'Важный', transcription: '/ɪmˈpɔːtənt/', difficulty: 3 },
                { english: 'Interesting', russian: 'Интересный', transcription: '/ˈɪntrəstɪŋ/', difficulty: 3 },
                { english: 'Difficult', russian: 'Сложный', transcription: '/ˈdɪfɪkəlt/', difficulty: 3 },
                { english: 'Language', russian: 'Язык', transcription: '/ˈlæŋɡwɪdʒ/', difficulty: 3 },
                { english: 'Education', russian: 'Образование', transcription: '/ˌedʒuˈkeɪʃn/', difficulty: 4 },
                { english: 'Technology', russian: 'Технология', transcription: '/tekˈnɒlədʒi/', difficulty: 4 },
                { english: 'Experience', russian: 'Опыт', transcription: '/ɪkˈspɪəriəns/', difficulty: 4 }
            ];
            
            this.currentWordIndex = 0;
            this.wordsLearnedToday = 0;
            this.dailyTarget = 10;
            this.totalWordsLearned = 0;
            this.streak = 0;
            this.lastStudyDate = null;
        this.repeatedToday = 0;
            
            this.init();
        }
        
        init() {
            console.log('Initializing WordLearningSystem...');
            this.loadProgress();
            this.updateDisplay();
            this.checkDailyReset();
        console.log('WordLearningSystem initialized.');
        }
        
        loadProgress() {
            const saved = localStorage.getItem('brandoBoomProgress');
            if (saved) {
                const data = JSON.parse(saved);
                this.wordsLearnedToday = data.wordsLearnedToday || 0;
                this.totalWordsLearned = data.totalWordsLearned || 0;
                this.streak = data.streak || 0;
                this.lastStudyDate = data.lastStudyDate || null;
            }
        
        const repeated = localStorage.getItem('repeatedToday');
        if (repeated) {
            this.repeatedToday = parseInt(repeated) || 0;
        }
        }
        
        saveProgress() {
            const data = {
                wordsLearnedToday: this.wordsLearnedToday,
                totalWordsLearned: this.totalWordsLearned,
                streak: this.streak,
                lastStudyDate: this.lastStudyDate
            };
            localStorage.setItem('brandoBoomProgress', JSON.stringify(data));
        localStorage.setItem('repeatedToday', this.repeatedToday.toString());
        }
        
        checkDailyReset() {
            const today = new Date().toDateString();
            if (this.lastStudyDate !== today) {
                if (this.lastStudyDate && this.wordsLearnedToday > 0) {
                    // Maintain streak if studied yesterday
                    const yesterday = new Date();
                    yesterday.setDate(yesterday.getDate() - 1);
                    if (this.lastStudyDate === yesterday.toDateString()) {
                        this.streak++;
                    } else {
                        this.streak = 0;
                    }
                }
                this.wordsLearnedToday = 0;
            this.repeatedToday = 0;
                this.lastStudyDate = today;
                this.saveProgress();
            }
        }
        
    get currentWord() {
        return this.words[this.currentWordIndex];
    }
    
    getTotalWords() {
        return this.totalWordsLearned;
    }
    
    getStreak() {
        return this.streak;
    }
    
    getRepeatedToday() {
        return this.repeatedToday;
    }
    
    getLearnedWords() {
        return this.words.filter(word => word.learned);
    }
    
    getWordsInLanguage(language) {
        // For now, return total words learned (simplified)
        return this.totalWordsLearned;
    }
    
    learnWord(wordId) {
        console.log('Learning word:', wordId);
        const word = this.words.find(w => w.english.toLowerCase() === wordId);
        if (word && !word.learned) {
            word.learned = true;
            word.learnedDate = new Date().toDateString();
            this.wordsLearnedToday++;
            this.totalWordsLearned++;
            this.saveProgress();
            this.updateDisplay();
            console.log('Word learned:', word.english);
            return true;
        }
        return false;
    }
    
    markWordAsRemembered(wordId) {
        const word = this.words.find(w => w.english.toLowerCase() === wordId);
        if (word) {
            word.remembered = (word.remembered || 0) + 1;
            word.lastReviewed = new Date().toDateString();
            this.saveProgress();
        }
    }
    
    markWordAsForgotten(wordId) {
        const word = this.words.find(w => w.english.toLowerCase() === wordId);
        if (word) {
            word.errors = (word.errors || 0) + 1;
            word.lastReviewed = new Date().toDateString();
            this.saveProgress();
        }
    }
    
    addRepeatedToday(count) {
        this.repeatedToday += count;
        this.saveProgress();
        }
        
        setLanguage(language) {
        console.log('Setting language to:', language);
        
        // Define words for different languages
        if (language === 'испанский') {
                this.words = [
                { english: 'Hola', russian: 'Привет', transcription: '/ˈola/', difficulty: 1 },
                { english: 'Adiós', russian: 'До свидания', transcription: '/aˈðjos/', difficulty: 1 },
                { english: 'Gracias', russian: 'Спасибо', transcription: '/ˈɡɾaθjas/', difficulty: 1 },
                { english: 'Por favor', russian: 'Пожалуйста', transcription: '/poɾ faˈβoɾ/', difficulty: 2 },
                { english: 'Lo siento', russian: 'Извините', transcription: '/lo ˈsjento/', difficulty: 2 },
                { english: 'Sí', russian: 'Да', transcription: '/si/', difficulty: 1 },
                { english: 'No', russian: 'Нет', transcription: '/no/', difficulty: 1 },
                { english: 'Agua', russian: 'Вода', transcription: '/ˈaɣwa/', difficulty: 1 },
                { english: 'Comida', russian: 'Еда', transcription: '/koˈmiða/', difficulty: 2 },
                { english: 'Casa', russian: 'Дом', transcription: '/ˈkasa/', difficulty: 1 }
            ];
        } else if (language === 'немецкий') {
            this.words = [
                { english: 'Hallo', russian: 'Привет', transcription: '/ˈhalo/', difficulty: 1 },
                { english: 'Auf Wiedersehen', russian: 'До свидания', transcription: '/aʊf ˈviːdɐzeːən/', difficulty: 3 },
                { english: 'Danke', russian: 'Спасибо', transcription: '/ˈdaŋkə/', difficulty: 1 },
                { english: 'Bitte', russian: 'Пожалуйста', transcription: '/ˈbɪtə/', difficulty: 1 },
                { english: 'Entschuldigung', russian: 'Извините', transcription: '/ɛntˈʃʊldɪɡʊŋ/', difficulty: 4 },
                { english: 'Ja', russian: 'Да', transcription: '/jaː/', difficulty: 1 },
                { english: 'Nein', russian: 'Нет', transcription: '/naɪn/', difficulty: 1 },
                { english: 'Wasser', russian: 'Вода', transcription: '/ˈvasɐ/', difficulty: 2 },
                { english: 'Essen', russian: 'Еда', transcription: '/ˈɛsən/', difficulty: 2 },
                { english: 'Haus', russian: 'Дом', transcription: '/haʊs/', difficulty: 1 }
            ];
        } else if (language === 'польский') {
            this.words = [
                { english: 'Cześć', russian: 'Привет', transcription: '/t͡ʂɛɕt͡ɕ/', difficulty: 2 },
                { english: 'Do widzenia', russian: 'До свидания', transcription: '/dɔ viˈd͡zɛɲa/', difficulty: 3 },
                { english: 'Dziękuję', russian: 'Спасибо', transcription: '/d͡ʑɛŋˈkujɛ/', difficulty: 3 },
                { english: 'Proszę', russian: 'Пожалуйста', transcription: '/ˈprɔʂɛ/', difficulty: 2 },
                { english: 'Przepraszam', russian: 'Извините', transcription: '/pʂɛˈprasam/', difficulty: 4 },
                { english: 'Tak', russian: 'Да', transcription: '/tak/', difficulty: 1 },
                { english: 'Nie', russian: 'Нет', transcription: '/ɲɛ/', difficulty: 1 },
                { english: 'Woda', russian: 'Вода', transcription: '/ˈvɔda/', difficulty: 2 },
                { english: 'Jedzenie', russian: 'Еда', transcription: '/jɛˈd͡zɛɲɛ/', difficulty: 3 },
                { english: 'Dom', russian: 'Дом', transcription: '/dɔm/', difficulty: 1 }
                ];
            } else {
            // Default English words
                this.words = [
                    { english: 'Hello', russian: 'Привет', transcription: '/həˈloʊ/', difficulty: 1 },
                    { english: 'Goodbye', russian: 'До свидания', transcription: '/ˌɡʊdˈbaɪ/', difficulty: 1 },
                    { english: 'Thank you', russian: 'Спасибо', transcription: '/ˈθæŋk juː/', difficulty: 1 },
                    { english: 'Please', russian: 'Пожалуйста', transcription: '/pliːz/', difficulty: 1 },
                    { english: 'Sorry', russian: 'Извините', transcription: '/ˈsɒri/', difficulty: 1 },
                    { english: 'Yes', russian: 'Да', transcription: '/jes/', difficulty: 1 },
                    { english: 'No', russian: 'Нет', transcription: '/nəʊ/', difficulty: 1 },
                    { english: 'Water', russian: 'Вода', transcription: '/ˈwɔːtə/', difficulty: 2 },
                    { english: 'Food', russian: 'Еда', transcription: '/fuːd/', difficulty: 2 },
                { english: 'House', russian: 'Дом', transcription: '/haʊs/', difficulty: 2 }
            ];
        }
        
        // Reset progress for new language
            this.currentWordIndex = 0;
        this.wordsLearnedToday = 0;
        this.totalWordsLearned = 0;
        this.streak = 0;
        this.lastStudyDate = null;
        this.repeatedToday = 0;
        
        this.saveProgress();
            this.updateDisplay();
        
        // Update achievements page if it's active
        if (document.querySelector('.achievements-page.active')) {
            updateAchievementsPage();
        }
    }
    
    updateDisplay() {
        // Update main page statistics
        const statValues = document.querySelectorAll('.stat-value');
        if (statValues[0]) statValues[0].textContent = this.wordsLearnedToday;
        if (statValues[1]) statValues[1].textContent = this.streak;
        if (statValues[2]) statValues[2].textContent = this.totalWordsLearned;
        
        // Update progress bar
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            const progress = (this.wordsLearnedToday / this.dailyTarget) * 100;
            progressFill.style.width = Math.min(progress, 100) + '%';
        }
        
        // Update current word display
        const wordEnglish = document.querySelector('.word-english');
        const wordTranscription = document.querySelector('.word-transcription');
        const wordRussian = document.querySelector('.word-russian');
        
        if (wordEnglish && this.currentWord) wordEnglish.textContent = this.currentWord.english;
        if (wordTranscription && this.currentWord) wordTranscription.textContent = this.currentWord.transcription;
        if (wordRussian && this.currentWord) wordRussian.textContent = this.currentWord.russian;
    }
    
    nextWord() {
        this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
        this.updateDisplay();
    }
    
    previousWord() {
        this.currentWordIndex = this.currentWordIndex === 0 ? this.words.length - 1 : this.currentWordIndex - 1;
        this.updateDisplay();
    }
    
    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #007AFF;
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
        }
        
        clearData() {
        if (confirm('Вы уверены, что хотите очистить все данные? Это сбросит прогресс и статистику.')) {
                this.wordsLearnedToday = 0;
                this.totalWordsLearned = 0;
                this.streak = 0;
                this.lastStudyDate = null;
            this.repeatedToday = 0;
                
            // Clear localStorage
                localStorage.removeItem('brandoBoomProgress');
            localStorage.removeItem('repeatedToday');
            
            // Reset words
            this.words.forEach(word => {
                word.learned = false;
                word.learnedDate = null;
                word.remembered = 0;
                word.errors = 0;
                word.lastReviewed = null;
            });
            
            // Reset current word index
            this.currentWordIndex = 0;
            
            // Update everything
            this.updateDisplay();
                this.showNotification('🗑️ Все данные очищены!');
            }
        }
        
    clearAchievements() {
        if (confirm('Вы уверены, что хотите сбросить все достижения?')) {
            localStorage.removeItem('unlockedAchievements');
            localStorage.removeItem('repeatedToday');
            
            // Reset word status
            this.words.forEach(word => {
                word.learned = false;
                word.learnedDate = null;
                word.remembered = 0;
                word.errors = 0;
                word.lastReviewed = null;
            });
            
            this.repeatedToday = 0;
            this.saveProgress();
            
            this.showNotification('🏆 Достижения сброшены!');
            
            // Update achievements page if it's active
            if (document.querySelector('.achievements-page.active')) {
                updateAchievementsPage();
            }
        }
    }
    
    resetAllProgress() {
        if (confirm('Вы уверены, что хотите сбросить ВСЕ данные? Это сбросит прогресс, достижения и статистику. Действие нельзя отменить.')) {
            // Clear all data
            this.wordsLearnedToday = 0;
            this.totalWordsLearned = 0;
            this.streak = 0;
            this.lastStudyDate = null;
            this.repeatedToday = 0;
            
            // Clear localStorage
            localStorage.removeItem('brandoBoomProgress');
            localStorage.removeItem('unlockedAchievements');
            localStorage.removeItem('repeatedToday');
            localStorage.removeItem('words');
            
            // Reset words
            this.words.forEach(word => {
                word.learned = false;
                word.learnedDate = null;
                word.remembered = 0;
                word.errors = 0;
                word.lastReviewed = null;
            });
            
            // Reset current word index
            this.currentWordIndex = 0;
            
            // Update everything
            this.updateDisplay();
            this.showNotification('🔄 Все данные сброшены! Начинаем заново!');
            
            // Update all pages if they're active
            if (document.querySelector('.achievements-page.active')) {
                updateAchievementsPage();
            }
            if (document.querySelector('.profile-page.active')) {
                updateProfilePage();
            }
            if (document.querySelector('.repeat-page.active')) {
                updateRepeatPage();
            }
        }
    }
    
    forceShowAchievements() {
        console.log('Forcing achievements to show...');
        
        // Clear any existing achievements
        const existingItems = document.querySelectorAll('.achievement-item');
        existingItems.forEach(item => item.remove());
        
        // Force update achievements page
        if (document.querySelector('.achievements-page.active')) {
            updateAchievementsPage();
        } else {
            // If achievements page is not active, show it temporarily
            document.querySelector('.achievements-page').classList.add('active');
            document.querySelector('.main-page').classList.remove('active');
            updateAchievementsPage();
            
            // Show for 3 seconds then go back
            setTimeout(() => {
                document.querySelector('.achievements-page').classList.remove('active');
                document.querySelector('.main-page').classList.add('active');
            }, 3000);
        }
        
        this.showNotification('🏆 Достижения принудительно обновлены!');
    }
    
    aboutApp() {
        alert('BrandoBoom - Приложение для изучения языков\n\nВерсия: 1.0.0\nРазработчик: BrandoBoom Team\n\nФункции:\n• Изучение слов\n• Повторение\n• Достижения\n• Статистика\n• Мультиязычность');
    }
    
    exportProgress() {
        const data = {
            wordsLearnedToday: this.wordsLearnedToday,
            totalWordsLearned: this.totalWordsLearned,
            streak: this.streak,
            lastStudyDate: this.lastStudyDate,
            repeatedToday: this.repeatedToday,
            unlockedAchievements: JSON.parse(localStorage.getItem('unlockedAchievements') || '[]')
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'brandoBoom-progress.json';
        a.click();
        URL.revokeObjectURL(url);
        
        this.showNotification('📤 Прогресс экспортирован!');
    }
}

// Global wordSystem variable
let wordSystem;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize word learning system
    wordSystem = new WordLearningSystem();
    
    // Force update achievements page after a delay to ensure DOM is ready
    setTimeout(() => {
        if (document.querySelector('.achievements-page.active')) {
            console.log('Forcing achievements page update after initialization...');
            updateAchievementsPage();
        }
    }, 500);
    
        // Language button functionality
    const languageButtons = document.querySelectorAll('.language-btn');
    
    languageButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            languageButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update word system language
            const language = this.querySelector('span').textContent;
            wordSystem.setLanguage(language);
            
            // Update achievements page if it's active
            if (document.querySelector('.achievements-page.active')) {
                updateAchievementsPage();
            }
        });
    });
    
    // Navigation functionality
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    console.log('Found nav items:', navItems.length);
    console.log('Found pages:', pages.length);
    console.log('Pages:', Array.from(pages).map(p => p.className));
    
    // Show main page by default
    document.querySelector('.main-page').classList.add('active');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked nav item
            this.classList.add('active');
            
            // Hide all pages
            pages.forEach(page => {
                page.classList.remove('active');
                console.log('Removed active from:', page.className);
            });
            
            // Show target page
            if (targetPage === 'learn') {
                document.querySelector('.main-page').classList.add('active');
                console.log('Switched to learn page');
            } else if (targetPage === 'subscription') {
                document.querySelector('.subscription-page').classList.add('active');
                console.log('Switched to subscription page');
            } else if (targetPage === 'repeat') {
                document.querySelector('.repeat-page').classList.add('active');
                updateRepeatPage();
                console.log('Switched to repeat page');
            } else if (targetPage === 'achievements') {
                document.querySelector('.achievements-page').classList.add('active');
                // Force update achievements page
                setTimeout(() => {
                updateAchievementsPage();
                }, 100);
                console.log('Switched to achievements page');
            } else if (targetPage === 'profile') {
                document.querySelector('.profile-page').classList.add('active');
                updateProfilePage();
                console.log('Switched to profile page');
            }
            // Add other pages here as needed
        });
    });

    // Add smooth transitions
    document.body.style.transition = 'all 0.3s ease';

    // Statistics are now updated in real-time by the word learning system

    // Add hover effects for better UX
    const statBoxes = document.querySelectorAll('.stat-box');
    
    statBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add notification functionality
    const notificationIcon = document.querySelector('.notification-icon');
    
    notificationIcon.addEventListener('click', function() {
        // Add a simple notification effect
        this.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 150);
        
        // Show a simple alert (in a real app, this would show a notification panel)
        alert('У вас нет новых уведомлений');
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });

    // Add touch support for mobile devices
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });

    document.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].clientY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe up - could be used for additional actions
                console.log('Swiped up');
            } else {
                // Swipe down - could be used for additional actions
                console.log('Swiped down');
            }
        }
    }

    // Add accessibility improvements
    const focusableElements = document.querySelectorAll('button, [tabindex]:not([tabindex="-1"])');
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '2px solid #007AFF';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    });

    // Add performance optimization
    let ticking = false;
    
    function updateLayout() {
        // Any layout updates can go here
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateLayout);
            ticking = true;
        }
    }
    
    // Listen for scroll events with throttling
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // Function to update profile page
    function updateProfilePage() {
        console.log('updateProfilePage called');
        
        // Update profile statistics
        const profileStatValues = document.querySelectorAll('.profile-page .stat-value');
        console.log('Found profile stat values:', profileStatValues.length);
        
        if (profileStatValues[0]) profileStatValues[0].textContent = wordSystem.totalWordsLearned;
        if (profileStatValues[1]) profileStatValues[1].textContent = wordSystem.streak;
        if (profileStatValues[2]) profileStatValues[2].textContent = getUnlockedAchievementsCount();
        
        // Update registration date
        const registrationDate = document.querySelector('.profile-page .info-value');
        if (registrationDate) {
            const today = new Date();
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            registrationDate.textContent = today.toLocaleDateString('ru-RU', options);
        }
        
        // Update favorite language
        const favoriteLanguage = document.querySelector('.profile-page .info-value:nth-child(2)');
        if (favoriteLanguage) {
            const activeLang = document.querySelector('.language-btn.active span');
            if (activeLang) {
                favoriteLanguage.textContent = activeLang.textContent.charAt(0).toUpperCase() + activeLang.textContent.slice(1);
            }
        }
        
        // Update achievements count in profile
        const achievementsCount = getUnlockedAchievementsCount();
        const achievementsStat = document.querySelector('.profile-page .stat-value:last-child');
        if (achievementsStat) {
            achievementsStat.textContent = achievementsCount;
        }
        
        // Update profile level based on achievements
        const profileLevel = document.querySelector('.profile-page .profile-level');
        if (profileLevel) {
            const level = getProfileLevel(achievementsCount, wordSystem.totalWordsLearned);
            profileLevel.textContent = level;
        }
    }
    
    function getProfileLevel(achievementsCount, totalWords) {
        if (totalWords >= 500 && achievementsCount >= 15) return 'Легенда';
        if (totalWords >= 200 && achievementsCount >= 10) return 'Мастер';
        if (totalWords >= 100 && achievementsCount >= 7) return 'Продвинутый';
        if (totalWords >= 50 && achievementsCount >= 5) return 'Средний';
        if (totalWords >= 20 && achievementsCount >= 3) return 'Начинающий';
        return 'Новичок';
    }
    
    // Add event listeners for profile settings
    document.addEventListener('change', function(e) {
        if (e.target.type === 'checkbox') {
            const settingName = e.target.closest('.setting-item').querySelector('span').textContent;
            const isEnabled = e.target.checked;
            
            // Save setting to localStorage
            const settings = JSON.parse(localStorage.getItem('brandoBoomSettings') || '{}');
            settings[settingName] = isEnabled;
            localStorage.setItem('brandoBoomSettings', JSON.stringify(settings));
            
            // Apply settings
            if (settingName === 'Темная тема') {
                document.body.classList.toggle('dark-theme', isEnabled);
            }
        }
    });
    
    // Load saved settings on page load
    document.addEventListener('DOMContentLoaded', function() {
        const settings = JSON.parse(localStorage.getItem('brandoBoomSettings') || '{}');
        
        // Apply saved settings
        if (settings['Уведомления'] !== undefined) {
            document.querySelector('input[type="checkbox"]').checked = settings['Уведомления'];
        }
        if (settings['Звуки'] !== undefined) {
            document.querySelectorAll('input[type="checkbox"]')[1].checked = settings['Звуки'];
        }
        if (settings['Темная тема'] !== undefined) {
            document.querySelectorAll('input[type="checkbox"]')[2].checked = settings['Темная тема'];
            document.body.classList.toggle('dark-theme', settings['Темная тема']);
        }
        
        // Add subscription button functionality
        const subscriptionButtons = document.querySelectorAll('.plan-btn');
        subscriptionButtons.forEach(button => {
            button.addEventListener('click', function() {
                const planName = this.closest('.plan-card').querySelector('h3').textContent;
                const planPrice = this.closest('.plan-card').querySelector('.plan-price').textContent;
                
                if (planName === 'Базовый') {
                    alert('Вы уже используете базовый план!');
                } else {
                    alert(`Вы выбрали план "${planName}" за ${planPrice}\n\nВ реальном приложении здесь была бы интеграция с платежной системой.`);
                }
            });
        });
    });
    
    // Add event listeners for learning buttons
    const learnBtn = document.querySelector('.learn-btn');
    if (learnBtn) {
        learnBtn.addEventListener('click', function() {
            const currentWord = wordSystem.currentWord;
            if (currentWord) {
                const success = wordSystem.learnWord(currentWord.english.toLowerCase());
                if (success) {
                    wordSystem.showNotification('🎉 Слово изучено!');
                    
                    // Update achievements page if it's active
                    if (document.querySelector('.achievements-page.active')) {
                        updateAchievementsPage();
                    }
                }
            }
        });
    }
    
    // Add event listeners for navigation buttons
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            wordSystem.nextWord();
        });
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            wordSystem.previousWord();
        });
    }
});

// Repeat Page Functionality
function updateRepeatPage() {
    const totalWords = wordSystem.getTotalWords();
    const repeatedToday = wordSystem.getRepeatedToday();
    
    // Update repeat statistics
    const repeatStats = document.querySelectorAll('.repeat-stat .stat-number');
    if (repeatStats[0]) repeatStats[0].textContent = totalWords;
    if (repeatStats[1]) repeatStats[1].textContent = repeatedToday;
    
    console.log('Updated repeat page - Total words:', totalWords, 'Repeated today:', repeatedToday);
}

// Repeat Session Management
let currentRepeatSession = null;
let currentWordIndex = 0;
let sessionWords = [];
let rememberedCount = 0;
let forgotCount = 0;

function startRepeatSession(mode) {
    const learnedWords = wordSystem.getLearnedWords();
    
    console.log('Starting repeat session. Mode:', mode, 'Learned words:', learnedWords.length);
    
    if (learnedWords.length === 0) {
        alert('Нет изученных слов для повторения. Сначала изучите несколько слов!');
        return;
    }
    
    // Filter words based on mode
    if (mode === 'errors') {
        sessionWords = learnedWords.filter(word => (word.errors || 0) > 0);
        if (sessionWords.length === 0) {
            alert('Нет слов с ошибками для повторения!');
            return;
        }
    } else {
        sessionWords = [...learnedWords];
        if (mode === 'fast') {
            // Shuffle for fast mode
            sessionWords.sort(() => Math.random() - 0.5);
        }
    }
    
    currentRepeatSession = mode;
    currentWordIndex = 0;
    rememberedCount = 0;
    forgotCount = 0;
    
    console.log('Session started with', sessionWords.length, 'words');
    
    // Show session interface
    const repeatModes = document.querySelector('.repeat-modes');
    const repeatSession = document.querySelector('.repeat-session');
    
    if (repeatModes) repeatModes.style.display = 'none';
    if (repeatSession) repeatSession.style.display = 'block';
    
    showNextWord();
}

function showNextWord() {
    if (currentWordIndex >= sessionWords.length) {
        showSessionResults();
        return;
    }
    
    const word = sessionWords[currentWordIndex];
    console.log('Showing word:', word.english, 'Index:', currentWordIndex + 1, 'of', sessionWords.length);
    
    const wordEnglish = document.querySelector('.word-card-review .word-english');
    const wordTranscription = document.querySelector('.word-card-review .word-transcription');
    const wordRussian = document.querySelector('.word-card-review .word-russian');
    const currentWordSpan = document.querySelector('.current-word');
    const totalWordsSpan = document.querySelector('.total-words');
    
    if (wordEnglish) wordEnglish.textContent = word.english;
    if (wordTranscription) wordTranscription.textContent = word.transcription;
    if (wordRussian) {
        wordRussian.textContent = word.russian;
        wordRussian.classList.add('hidden');
    }
    
    if (currentWordSpan) currentWordSpan.textContent = currentWordIndex + 1;
    if (totalWordsSpan) totalWordsSpan.textContent = sessionWords.length;
    
    // Show only show answer button initially
    const showAnswerBtn = document.querySelector('.btn-show-answer');
    const rememberedBtn = document.querySelector('.btn-remembered');
    const forgotBtn = document.querySelector('.btn-forgot');
    
    if (showAnswerBtn) showAnswerBtn.style.display = 'inline-block';
    if (rememberedBtn) rememberedBtn.style.display = 'none';
    if (forgotBtn) forgotBtn.style.display = 'none';
}

function showAnswer() {
    const wordRussian = document.querySelector('.word-card-review .word-russian');
    const showAnswerBtn = document.querySelector('.btn-show-answer');
    const rememberedBtn = document.querySelector('.btn-remembered');
    const forgotBtn = document.querySelector('.btn-forgot');
    
    if (wordRussian) wordRussian.classList.remove('hidden');
    if (showAnswerBtn) showAnswerBtn.style.display = 'none';
    if (rememberedBtn) rememberedBtn.style.display = 'inline-block';
    if (forgotBtn) forgotBtn.style.display = 'inline-block';
    
    console.log('Answer shown for word:', sessionWords[currentWordIndex].english);
}

function markWord(remembered) {
    const word = sessionWords[currentWordIndex];
    console.log('Marking word:', word.english, 'as', remembered ? 'remembered' : 'forgotten');
    
    if (remembered) {
        rememberedCount++;
        wordSystem.markWordAsRemembered(word.english.toLowerCase());
    } else {
        forgotCount++;
        wordSystem.markWordAsForgotten(word.english.toLowerCase());
    }
    
    currentWordIndex++;
    
    // Update achievements page if it's active
    if (document.querySelector('.achievements-page.active')) {
        updateAchievementsPage();
    }
    
    showNextWord();
}

function showSessionResults() {
    console.log('Session completed. Remembered:', rememberedCount, 'Forgot:', forgotCount);
    
    const sessionResults = document.querySelector('.session-results');
    const reviewActions = document.querySelector('.review-actions');
    const rememberedCountSpan = document.querySelector('.remembered-count');
    const forgotCountSpan = document.querySelector('.forgot-count');
    
    if (sessionResults) sessionResults.style.display = 'block';
}