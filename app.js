// অ্যাপের প্রধান জাভাস্ক্রিপ্ট ফাইল
document.addEventListener('DOMContentLoaded', function () {
    // অ্যাপের গ্লোবাল ভেরিয়েবল
    const app = {
        currentDate: new Date().toISOString().split('T')[0],
        selectedDate: new Date().toISOString().split('T')[0],
        currentSection: 'dashboard',
        deferredPrompt: null,
        foodDatabase: [],
        diaryEntries: {},
        userTargets: {
            dailyCalorie: 2000,
            protein: 50,
            carbs: 250,
            fat: 65,
            weightGoal: 'maintain',
            userName: 'আপনার নাম'
        }
    };

    // DOM এলিমেন্ট সিলেক্টর
    const elements = {
        // নেভিগেশন
        menuBtn: document.getElementById('menuBtn'),
        closeBtn: document.getElementById('closeBtn'),
        sidebar: document.getElementById('sidebar'),

        // সেকশন লিঙ্ক
        sectionLinks: document.querySelectorAll('.sidebar-menu a'),
        contentSections: document.querySelectorAll('.content-section'),

        // তারিখ
        todayDate: document.getElementById('todayDate'),
        currentDate: document.getElementById('currentDate'),
        diaryDate: document.getElementById('diaryDate'),
        prevDay: document.getElementById('prevDay'),
        nextDay: document.getElementById('nextDay'),

        // ড্যাশবোর্ড
        caloriesConsumed: document.getElementById('caloriesConsumed'),
        calorieTarget: document.getElementById('calorieTarget'),
        calorieProgress: document.getElementById('calorieProgress'),
        proteinConsumed: document.getElementById('proteinConsumed'),
        carbsConsumed: document.getElementById('carbsConsumed'),
        fatConsumed: document.getElementById('fatConsumed'),
        recentFoodsList: document.getElementById('recentFoodsList'),

        // ডায়েরি
        breakfastList: document.getElementById('breakfastList'),
        lunchList: document.getElementById('lunchList'),
        dinnerList: document.getElementById('dinnerList'),
        snacksList: document.getElementById('snacksList'),
        diaryTotalCalories: document.getElementById('diaryTotalCalories'),
        diaryTotalProtein: document.getElementById('diaryTotalProtein'),
        diaryTotalCarbs: document.getElementById('diaryTotalCarbs'),
        diaryTotalFat: document.getElementById('diaryTotalFat'),

        // খাবার যোগ ফর্ম
        addFoodForm: document.getElementById('addFoodForm'),
        resetForm: document.getElementById('resetForm'),
        myFoodsList: document.getElementById('myFoodsList'),

        // অনুসন্ধান
        searchInput: document.getElementById('searchInput'),
        searchBtn: document.getElementById('searchBtn'),
        searchResults: document.getElementById('searchResults'),

        // লক্ষ্য ফর্ম
        targetForm: document.getElementById('targetForm'),
        userNameInput: document.getElementById('userNameInput'),
        dailyCalorieTarget: document.getElementById('dailyCalorieTarget'),
        calorieRange: document.getElementById('calorieRange'),
        currentCalorieValue: document.getElementById('currentCalorieValue'),
        proteinTarget: document.getElementById('proteinTarget'),
        carbsTarget: document.getElementById('carbsTarget'),
        fatTarget: document.getElementById('fatTarget'),
        weightGoal: document.getElementById('weightGoal'),

        // লক্ষ্য সারাংশ
        targetCalorieDisplay: document.getElementById('targetCalorieDisplay'),
        targetProteinDisplay: document.getElementById('targetProteinDisplay'),
        targetCarbsDisplay: document.getElementById('targetCarbsDisplay'),
        targetFatDisplay: document.getElementById('targetFatDisplay'),
        targetWeightDisplay: document.getElementById('targetWeightDisplay'),

        // BMI ক্যালকুলেটর
        userAge: document.getElementById('userAge'),
        userGender: document.getElementById('userGender'),
        userHeight: document.getElementById('userHeight'),
        userWeight: document.getElementById('userWeight'),
        activityLevel: document.getElementById('activityLevel'),
        calculateBMI: document.getElementById('calculateBMI'),
        bmiResult: document.getElementById('bmiResult'),

        // চার্ট
        generateChart: document.getElementById('generateChart'),
        avgDailyCalories: document.getElementById('avgDailyCalories'),
        chartTargetCalories: document.getElementById('chartTargetCalories'),
        chartGoalAchievement: document.getElementById('chartGoalAchievement'),
        dietRecommendations: document.getElementById('dietRecommendations'),
        chartDateRange: document.getElementById('chartDateRange'),
        calorieChart: document.getElementById('calorieChart'),

        // ড্যাশবোর্ড চার্ট
        dashboardChart: document.getElementById('dashboardChart'),
        chartFilters: document.querySelectorAll('.chart-filter-btn'),

        // মডাল
        foodModal: document.getElementById('foodModal'),
        modalClose: document.getElementById('modalClose'),
        modalTitle: document.getElementById('modalTitle'),
        modalBody: document.getElementById('modalBody'),

        // FAB এবং অ্যাড ফুড বাটন
        fab: document.getElementById('fab'),
        addFoodBtns: document.querySelectorAll('.add-food-btn'),

        // ইনস্টলেশন
        installPrompt: document.getElementById('installPrompt'),
        installCancel: document.getElementById('installCancel'),
        installConfirm: document.getElementById('installConfirm'),

        // ব্যবহারকারীর নাম
        userName: document.getElementById('userName')
    };

    // প্রি-ডিফাইনড খাবার ডাটাবেস - বাহ্যিক ফাইল থেকে লোড হবে
    // bengali-foods.js ফাইলে 200+ বাংলাদেশী খাবারের তথ্য রয়েছে
    const predefinedFoods = typeof bengaliFoods !== 'undefined' ? bengaliFoods : [];

    // লোকাল স্টোরেজ থেকে ডেটা লোড
    function loadData() {
        // খাবার ডাটাবেস লোড
        const savedFoods = localStorage.getItem('healthAppFoods');
        app.foodDatabase = savedFoods ? JSON.parse(savedFoods) : [...predefinedFoods];

        // ডায়েরি এন্ট্রি লোড
        const savedDiary = localStorage.getItem('healthAppDiary');
        app.diaryEntries = savedDiary ? JSON.parse(savedDiary) : {};

        // ব্যবহারকারীর লক্ষ্য লোড
        const savedTargets = localStorage.getItem('healthAppTargets');
        if (savedTargets) {
            app.userTargets = JSON.parse(savedTargets);
        }

        // ব্যবহারকারীর নাম সেট
        elements.userName.textContent = app.userTargets.userName;
        if (elements.userNameInput) {
            elements.userNameInput.value = app.userTargets.userName;
        }
    }

    // লোকাল স্টোরেজে ডেটা সেভ
    function saveData() {
        localStorage.setItem('healthAppFoods', JSON.stringify(app.foodDatabase));
        localStorage.setItem('healthAppDiary', JSON.stringify(app.diaryEntries));
        localStorage.setItem('healthAppTargets', JSON.stringify(app.userTargets));
    }

    // তারিখ ফরম্যাট ফাংশন
    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('bn-BD', options);
    }

    function formatShortDate(dateString) {
        const date = new Date(dateString);
        const today = new Date(app.currentDate);
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        if (dateString === app.currentDate) {
            return 'আজ';
        } else if (dateString === yesterday.toISOString().split('T')[0]) {
            return 'গতকাল';
        } else {
            return date.toLocaleDateString('bn-BD', { month: 'short', day: 'numeric' });
        }
    }

    // অ্যাপ ইনিশিয়ালাইজেশন
    function initApp() {
        // ডেটা লোড
        loadData();

        // তারিখ সেট
        elements.todayDate.textContent = formatDate(app.currentDate);
        elements.currentDate.textContent = formatDate(app.currentDate);
        elements.diaryDate.textContent = formatShortDate(app.selectedDate);

        // ইভেন্ট লিসেনার সেট আপ
        setupEventListeners();

        // ড্যাশবোর্ড আপডেট
        updateDashboard();

        // ডায়েরি আপডেট
        updateDiary();

        // আমার খাবার তালিকা আপডেট
        updateMyFoodsList();

        // লক্ষ্য ফর্ম আপডেট
        updateTargetForm();

        // PWA ইনস্টলেশন প্রম্পট
        setupPWA();
    }

    // ইভেন্ট লিসেনার সেট আপ
    function setupEventListeners() {
        // নেভিগেশন মেনু
        elements.menuBtn.addEventListener('click', () => {
            elements.sidebar.style.left = '0';
        });

        elements.closeBtn.addEventListener('click', () => {
            elements.sidebar.style.left = '-300px';
        });

        // সেকশন নেভিগেশন
        elements.sectionLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute('href').substring(1);

                // সাইডবার বন্ধ করুন
                elements.sidebar.style.left = '-300px';

                // সেকশন পরিবর্তন
                switchSection(sectionId);

                // অ্যাকটিভ ক্লাস আপডেট
                elements.sectionLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        // তারিখ পরিবর্তন
        elements.prevDay.addEventListener('click', () => {
            changeDiaryDate(-1);
        });

        elements.nextDay.addEventListener('click', () => {
            changeDiaryDate(1);
        });

        // খাবার যোগ ফর্ম
        elements.addFoodForm.addEventListener('submit', handleAddFood);
        elements.resetForm.addEventListener('click', resetFoodForm);

        // অনুসন্ধান
        elements.searchBtn.addEventListener('click', handleSearch);
        elements.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });

        // লক্ষ্য ফর্ম
        elements.targetForm.addEventListener('submit', handleTargetSubmit);
        elements.calorieRange.addEventListener('input', () => {
            elements.dailyCalorieTarget.value = elements.calorieRange.value;
            elements.currentCalorieValue.textContent = elements.calorieRange.value;
        });

        elements.dailyCalorieTarget.addEventListener('input', () => {
            elements.calorieRange.value = elements.dailyCalorieTarget.value;
            elements.currentCalorieValue.textContent = elements.dailyCalorieTarget.value;
        });

        // BMI ক্যালকুলেশন
        if (elements.calculateBMI) {
            elements.calculateBMI.addEventListener('click', calculateAndSetTargets);
        }

        // চার্ট তৈরি
        elements.generateChart.addEventListener('click', generateDietChart);

        // মডাল বন্ধ
        elements.modalClose.addEventListener('click', () => {
            elements.foodModal.classList.remove('active');
        });

        // FAB বাটন
        elements.fab.addEventListener('click', () => {
            switchSection('add-food');
        });

        // ডায়েরিতে খাবার যোগ করার বাটন
        elements.addFoodBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const meal = e.target.getAttribute('data-meal');
                showAddFoodToMealModal(meal);
            });
        });

        // ইনস্টলেশন প্রম্পট
        elements.installCancel.addEventListener('click', () => {
            elements.installPrompt.classList.remove('show');
        });

        elements.installConfirm.addEventListener('click', () => {
            if (app.deferredPrompt) {
                app.deferredPrompt.prompt();
                app.deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                    } else {
                        console.log('User dismissed the install prompt');
                    }
                    app.deferredPrompt = null;
                    elements.installPrompt.classList.remove('show');
                });
            }
        });

        // উইন্ডো ক্লিক করে মডাল বন্ধ
        window.addEventListener('click', (e) => {
            if (e.target === elements.foodModal) {
                elements.foodModal.classList.remove('active');
            }
        });

        // ড্যাশবোর্ড চার্ট ফিল্টার
        elements.chartFilters.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // অ্যাকটিভ ক্লাস আপডেট
                elements.chartFilters.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');

                // চার্ট আপডেট
                const range = e.target.getAttribute('data-range');
                updateDashboardChart(range);
            });
        });

        // পুষ্টি ক্যালকুলেটর
        const calculatorForm = document.getElementById('calculatorForm');
        const resetCalculator = document.getElementById('resetCalculator');
        const applyCalculatedTargets = document.getElementById('applyCalculatedTargets');

        if (calculatorForm) {
            calculatorForm.addEventListener('submit', handleCalculatorSubmit);
        }

        if (resetCalculator) {
            resetCalculator.addEventListener('click', () => {
                calculatorForm.reset();
                updateGoalDisplay();
                document.getElementById('calculatorResults').style.display = 'none';
            });
        }

        if (applyCalculatedTargets) {
            applyCalculatedTargets.addEventListener('click', applyCalculatedNutritionTargets);
        }

        // লক্ষ্য স্লাইডার
        const goalRangeSlider = document.getElementById('calcGoalRange');
        if (goalRangeSlider) {
            goalRangeSlider.addEventListener('input', updateGoalDisplay);
            // প্রাথমিক মান সেট করুন
            updateGoalDisplay();
        }
    }

    // সেকশন পরিবর্তন ফাংশন
    function switchSection(sectionId) {
        // বর্তমান সেকশন লুকান
        elements.contentSections.forEach(section => {
            section.classList.remove('active');
        });

        // নতুন সেকশন দেখান
        const newSection = document.getElementById(sectionId);
        if (newSection) {
            newSection.classList.add('active');
            app.currentSection = sectionId;

            // নির্দিষ্ট সেকশনের জন্য অতিরিক্ত সেটআপ
            if (sectionId === 'dashboard') {
                updateDashboard();
            } else if (sectionId === 'food-diary') {
                updateDiary();
            } else if (sectionId === 'add-food') {
                updateMyFoodsList();
            } else if (sectionId === 'search-food') {
                // ডিফল্টভাবে সব খাবার দেখান
                handleSearch();
            } else if (sectionId === 'target') {
                updateTargetDisplay();
            }
        }
    }

    // ডায়েরি তারিখ পরিবর্তন
    function changeDiaryDate(days) {
        const date = new Date(app.selectedDate);
        date.setDate(date.getDate() + days);
        app.selectedDate = date.toISOString().split('T')[0];
        elements.diaryDate.textContent = formatShortDate(app.selectedDate);
        updateDiary();
    }

    // ড্যাশবোর্ড আপডেট
    function updateDashboard() {
        // আজকের খাবারের তথ্য সংগ্রহ
        const todayEntries = app.diaryEntries[app.currentDate] || { breakfast: [], lunch: [], dinner: [], snacks: [] };

        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFat = 0;

        // সকল খাবার থেকে পুষ্টিগুণ যোগ করুন
        ['breakfast', 'lunch', 'dinner', 'snacks'].forEach(meal => {
            todayEntries[meal].forEach(food => {
                totalCalories += food.calories;
                totalProtein += food.protein;
                totalCarbs += food.carbs;
                totalFat += food.fat;
            });
        });

        // ড্যাশবোর্ডে তথ্য দেখান
        elements.caloriesConsumed.textContent = totalCalories;
        elements.proteinConsumed.textContent = totalProtein.toFixed(1) + 'g';
        elements.carbsConsumed.textContent = totalCarbs.toFixed(1) + 'g';
        elements.fatConsumed.textContent = totalFat.toFixed(1) + 'g';

        // ক্যালরি লক্ষ্য আপডেট
        elements.calorieTarget.textContent = `লক্ষ্য: ${app.userTargets.dailyCalorie} ক্যালরি`;

        // প্রগ্রেস বার আপডেট
        const caloriePercentage = Math.min(100, (totalCalories / app.userTargets.dailyCalorie) * 100);
        elements.calorieProgress.style.width = `${caloriePercentage}%`;

        // সাম্প্রতিক খাবার তালিকা আপডেট
        updateRecentFoodsList(todayEntries);

        // ড্যাশবোর্ড চার্ট আপডেট
        const activeFilter = document.querySelector('.chart-filter-btn.active');
        const range = activeFilter ? activeFilter.getAttribute('data-range') : 'week';
        updateDashboardChart(range);
    }

    // ড্যাশবোর্ড চার্ট আপডেট
    function updateDashboardChart(range) {
        let days = 7;
        let labels = [];
        let data = [];

        if (range === 'month') {
            days = 30;
        }

        // ডেটা প্রস্তুত করা
        for (let i = days - 1; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];

            // লেবেল
            labels.push(formatShortDate(dateString));

            // ডেটা
            const diaryEntry = app.diaryEntries[dateString] || { breakfast: [], lunch: [], dinner: [], snacks: [] };
            let totalCalories = 0;
            ['breakfast', 'lunch', 'dinner', 'snacks'].forEach(meal => {
                diaryEntry[meal].forEach(food => {
                    totalCalories += food.calories;
                });
            });
            data.push(totalCalories);
        }

        // চার্ট রেন্ডার (আগের চার্ট থাকলে ধ্বংস করা)
        if (window.dashboardChartInstance) {
            window.dashboardChartInstance.destroy();
        }

        if (elements.dashboardChart) {
            const ctx = elements.dashboardChart.getContext('2d');
            window.dashboardChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'ক্যালরি গ্রহণ',
                        data: data,
                        backgroundColor: '#4CAF50',
                        borderRadius: 4,
                        maxBarThickness: 30
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                display: false
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }
    }

    // সাম্প্রতিক খাবার তালিকা আপডেট
    function updateRecentFoodsList(todayEntries) {
        elements.recentFoodsList.innerHTML = '';

        // সকল খাবার সংগ্রহ
        let allFoods = [];
        ['breakfast', 'lunch', 'dinner', 'snacks'].forEach(meal => {
            todayEntries[meal].forEach(food => {
                allFoods.push({ ...food, meal });
            });
        });

        if (allFoods.length === 0) {
            elements.recentFoodsList.innerHTML = '<p class="empty-state">আজ কোনো খাবার যোগ করা হয়নি।</p>';
            return;
        }

        // সর্বশেষ ৫টি খাবার দেখান
        const recentFoods = allFoods.slice(-5).reverse();

        recentFoods.forEach(food => {
            const foodItem = document.createElement('div');
            foodItem.className = 'food-list-item';
            foodItem.innerHTML = `
                <div class="food-list-item-header">
                    <h4>${food.name}</h4>
                    <span class="food-item-calories">${food.calories} ক্যালরি</span>
                </div>
                <div class="food-list-item-nutrition">
                    <span>প্রোটিন: ${food.protein}g</span>
                    <span>কার্বস: ${food.carbs}g</span>
                    <span>ফ্যাট: ${food.fat}g</span>
                </div>
                <div class="food-list-item-info">
                    <p>${getMealName(food.meal)} - ${food.serving}g</p>
                </div>
            `;
            elements.recentFoodsList.appendChild(foodItem);
        });
    }

    // ডায়েরি আপডেট
    function updateDiary() {
        // নির্বাচিত তারিখের এন্ট্রি পাওয়া
        const diaryEntry = app.diaryEntries[app.selectedDate] || {
            breakfast: [],
            lunch: [],
            dinner: [],
            snacks: []
        };

        // প্রতিটি খাবারের তালিকা আপডেট
        updateMealList('breakfast', diaryEntry.breakfast);
        updateMealList('lunch', diaryEntry.lunch);
        updateMealList('dinner', diaryEntry.dinner);
        updateMealList('snacks', diaryEntry.snacks);

        // সারাংশ আপডেট
        updateDiarySummary(diaryEntry);
    }

    // খাবারের তালিকা আপডেট
    function updateMealList(mealType, foods) {
        const mealList = document.getElementById(`${mealType}List`);
        mealList.innerHTML = '';

        if (foods.length === 0) {
            mealList.innerHTML = '<p class="empty-state">কোনো খাবার যোগ করা হয়নি</p>';
            return;
        }

        foods.forEach((food, index) => {
            const foodItem = document.createElement('div');
            foodItem.className = 'food-item';
            foodItem.innerHTML = `
                <div class="food-item-info">
                    <h4>${food.name}</h4>
                    <p>${food.serving}g - প্রোটিন: ${food.protein}g, কার্বস: ${food.carbs}g, ফ্যাট: ${food.fat}g</p>
                </div>
                <div class="food-item-details">
                    <span class="food-item-calories">${food.calories} ক্যালরি</span>
                    <div class="food-item-actions">
                        <button class="edit-btn" data-meal="${mealType}" data-index="${index}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="delete-btn" data-meal="${mealType}" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
            mealList.appendChild(foodItem);
        });

        // ইভেন্ট লিসেনার যোগ
        mealList.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const meal = e.target.closest('button').getAttribute('data-meal');
                const index = parseInt(e.target.closest('button').getAttribute('data-index'));
                editFoodFromMeal(meal, index);
            });
        });

        mealList.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const meal = e.target.closest('button').getAttribute('data-meal');
                const index = parseInt(e.target.closest('button').getAttribute('data-index'));
                deleteFoodFromMeal(meal, index);
            });
        });
    }

    // ডায়েরি সারাংশ আপডেট
    function updateDiarySummary(diaryEntry) {
        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFat = 0;

        // সকল খাবার থেকে পুষ্টিগুণ যোগ করুন
        ['breakfast', 'lunch', 'dinner', 'snacks'].forEach(meal => {
            diaryEntry[meal].forEach(food => {
                totalCalories += food.calories;
                totalProtein += food.protein;
                totalCarbs += food.carbs;
                totalFat += food.fat;
            });
        });

        // সারাংশ আপডেট
        elements.diaryTotalCalories.textContent = totalCalories;
        elements.diaryTotalProtein.textContent = totalProtein.toFixed(1) + 'g';
        elements.diaryTotalCarbs.textContent = totalCarbs.toFixed(1) + 'g';
        elements.diaryTotalFat.textContent = totalFat.toFixed(1) + 'g';
    }

    // খাবার যোগ ফর্ম হ্যান্ডলার
    function handleAddFood(e) {
        e.preventDefault();

        // ফর্ম ডেটা সংগ্রহ
        const foodName = document.getElementById('foodName').value;
        const foodCalories = parseFloat(document.getElementById('foodCalories').value);
        const foodProtein = parseFloat(document.getElementById('foodProtein').value) || 0;
        const foodCarbs = parseFloat(document.getElementById('foodCarbs').value) || 0;
        const foodFat = parseFloat(document.getElementById('foodFat').value) || 0;
        const foodServing = parseFloat(document.getElementById('foodServing').value) || 100;
        const foodCategory = document.getElementById('foodCategory').value;

        // নতুন খাবার আইডি
        const newId = app.foodDatabase.length > 0
            ? Math.max(...app.foodDatabase.map(f => f.id)) + 1
            : 1;

        // নতুন খাবার অবজেক্ট
        const newFood = {
            id: newId,
            name: foodName,
            calories: foodCalories,
            protein: foodProtein,
            carbs: foodCarbs,
            fat: foodFat,
            serving: foodServing,
            category: foodCategory
        };

        // ডাটাবেসে যোগ
        app.foodDatabase.push(newFood);

        // লোকাল স্টোরেজে সেভ
        saveData();

        // ফর্ম রিসেট
        resetFoodForm();

        // খাবার তালিকা আপডেট
        updateMyFoodsList();

        // সফলতা বার্তা
        showMessage('খাবার সফলভাবে সংরক্ষণ হয়েছে!', 'success');
    }

    // খাবার ফর্ম রিসেট
    function resetFoodForm() {
        elements.addFoodForm.reset();
        document.getElementById('foodServing').value = 100;
    }

    // আমার খাবার তালিকা আপডেট
    function updateMyFoodsList() {
        elements.myFoodsList.innerHTML = '';

        if (app.foodDatabase.length === 0) {
            elements.myFoodsList.innerHTML = '<p class="empty-state">কোনো খাবার সংরক্ষণ করা হয়নি</p>';
            return;
        }

        // শুধুমাত্র ব্যবহারকারীর সংরক্ষিত খাবার (প্রি-ডিফাইনড নয়)
        const userFoods = app.foodDatabase.filter(food => food.id > 10).sort((a, b) => b.name.localeCompare(a.name, 'bn'));

        if (userFoods.length === 0) {
            elements.myFoodsList.innerHTML = '<p class="empty-state">কোনো খাবার সংরক্ষণ করা হয়নি</p>';
            return;
        }

        userFoods.forEach(food => {
            const foodItem = document.createElement('div');
            foodItem.className = 'food-list-item';
            foodItem.innerHTML = `
                <div class="food-list-item-header">
                    <h4>${food.name}</h4>
                    <span class="food-item-calories">${food.calories} ক্যালরি</span>
                </div>
                <div class="food-list-item-nutrition">
                    <span>প্রোটিন: ${food.protein}g</span>
                    <span>কার্বস: ${food.carbs}g</span>
                    <span>ফ্যাট: ${food.fat}g</span>
                </div>
                <div class="food-list-item-info">
                    <p>সার্ভিং: ${food.serving}g</p>
                </div>
                <div class="food-list-item-actions">
                    <button class="add-to-diary-btn" data-id="${food.id}">
                        <i class="fas fa-plus"></i> ডায়েরিতে যোগ করুন
                    </button>
                    <button class="delete-food-btn" data-id="${food.id}">
                        <i class="fas fa-trash"></i> মুছুন
                    </button>
                </div>
            `;
            elements.myFoodsList.appendChild(foodItem);
        });

        // ইভেন্ট লিসেনার যোগ
        elements.myFoodsList.querySelectorAll('.add-to-diary-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const foodId = parseInt(e.target.closest('button').getAttribute('data-id'));
                showAddToDiaryModal(foodId);
            });
        });

        elements.myFoodsList.querySelectorAll('.delete-food-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const foodId = parseInt(e.target.closest('button').getAttribute('data-id'));
                deleteFoodFromDatabase(foodId);
            });
        });
    }

    // খাবার অনুসন্ধান হ্যান্ডলার
    function handleSearch() {
        const query = elements.searchInput.value.trim().toLowerCase();
        const filterType = document.getElementById('searchFilter').value;

        // খাবার ডাটাবেস থেকে অনুসন্ধান
        const results = app.foodDatabase.filter(food => {
            // নাম দিয়ে অনুসন্ধান (যদি query খালি হয়, সব ম্যাচ করবে)
            const matchesName = query === '' || food.name.toLowerCase().includes(query);
            let matchesType = true;

            // ক্যাটাগরি এবং পুষ্টিগুণ ফিল্টার
            if (filterType !== 'all') {
                if (['rice_bread', 'fish_meat', 'dal', 'veg', 'sweets', 'fastfood', 'fruits'].includes(filterType)) {
                    matchesType = food.type === filterType;
                } else if (filterType === 'low_calorie') {
                    matchesType = food.calories <= 150;
                } else if (filterType === 'high_protein') {
                    matchesType = food.protein >= 15;
                } else if (filterType === 'low_carb') {
                    matchesType = food.carbs <= 20;
                } else if (filterType === 'low_fat') {
                    matchesType = food.fat <= 5;
                } else if (filterType === 'high_fiber') {
                    // ফাইবার ডেটা নেই, তাই আমরা অনুমান করতে পারি বা আপাতত সবজি/ফল দেখাতে পারি
                    // অথবা ভবিষ্যতের জন্য রেখে দিতে পারি। এখানে আমরা সবজি এবং ফল দেখাব।
                    matchesType = ['veg', 'fruits'].includes(food.type);
                }
            }

            return matchesName && matchesType;
        }).sort((a, b) => b.name.localeCompare(a.name, 'bn'));

        // ফলাফল দেখান
        displaySearchResults(results);
    }

    // ফিল্টার পরিবর্তন ইভেন্ট লিসেনার
    const searchFilter = document.getElementById('searchFilter');
    if (searchFilter) {
        searchFilter.addEventListener('change', handleSearch);
    }

    // অনুসন্ধান ফলাফল দেখান
    function displaySearchResults(results) {
        elements.searchResults.innerHTML = '';

        if (results.length === 0) {
            elements.searchResults.classList.add('empty');
            elements.searchResults.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <h3>কোনো ফলাফল পাওয়া যায়নি</h3>
                    <p>"${elements.searchInput.value}" এর সাথে মিলছে না</p>
                </div>
            `;
            return;
        }

        // Remove empty class when showing results
        elements.searchResults.classList.remove('empty');

        results.forEach(food => {
            const resultItem = document.createElement('div');
            resultItem.className = 'food-list-item';
            resultItem.innerHTML = `
                <div class="food-list-item-header">
                    <h4>${food.name}</h4>
                    <span class="food-item-calories">${food.calories} ক্যালরি (প্রতি 100g)</span>
                </div>
                <div class="food-list-item-nutrition">
                    <span>প্রোটিন: ${food.protein}g</span>
                    <span>কার্বোহাইড্রেট: ${food.carbs}g</span>
                    <span>ফ্যাট: ${food.fat}g</span>
                </div>
                <div class="food-list-item-actions">
                    <button class="add-to-diary-btn" data-id="${food.id}">
                        <i class="fas fa-plus"></i> ডায়েরিতে যোগ করুন
                    </button>
                </div>
            `;
            elements.searchResults.appendChild(resultItem);
        });

        // ইভেন্ট লিসেনার যোগ
        elements.searchResults.querySelectorAll('.add-to-diary-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const foodId = parseInt(e.target.closest('button').getAttribute('data-id'));
                showAddToDiaryModal(foodId);
            });
        });
    }

    // লক্ষ্য ফর্ম হ্যান্ডলার
    function handleTargetSubmit(e) {
        e.preventDefault();

        // ফর্ম ডেটা সংগ্রহ
        app.userTargets.userName = elements.userNameInput.value;
        app.userTargets.dailyCalorie = parseInt(elements.dailyCalorieTarget.value);
        app.userTargets.protein = parseInt(elements.proteinTarget.value);
        app.userTargets.carbs = parseInt(elements.carbsTarget.value);
        app.userTargets.fat = parseInt(elements.fatTarget.value);
        app.userTargets.weightGoal = elements.weightGoal.value;

        // লোকাল স্টোরেজে সেভ
        saveData();

        // ব্যবহারকারীর নাম আপডেট
        elements.userName.textContent = app.userTargets.userName;

        // লক্ষ্য ডিসপ্লে আপডেট
        updateTargetDisplay();

        // ড্যাশবোর্ড আপডেট
        updateDashboard();

        // সফলতা বার্তা
        showMessage('লক্ষ্য সফলভাবে সংরক্ষণ হয়েছে!', 'success');
    }

    // লক্ষ্য ফর্ম আপডেট
    function updateTargetForm() {
        elements.userNameInput.value = app.userTargets.userName;
        elements.dailyCalorieTarget.value = app.userTargets.dailyCalorie;
        elements.calorieRange.value = app.userTargets.dailyCalorie;
        elements.currentCalorieValue.textContent = app.userTargets.dailyCalorie;
        elements.proteinTarget.value = app.userTargets.protein;
        elements.carbsTarget.value = app.userTargets.carbs;
        elements.fatTarget.value = app.userTargets.fat;
        elements.weightGoal.value = app.userTargets.weightGoal;
    }

    // লক্ষ্য ডিসপ্লে আপডেট
    function updateTargetDisplay() {
        elements.targetCalorieDisplay.textContent = app.userTargets.dailyCalorie;
        elements.targetProteinDisplay.textContent = app.userTargets.protein + 'g';
        elements.targetCarbsDisplay.textContent = app.userTargets.carbs + 'g';
        elements.targetFatDisplay.textContent = app.userTargets.fat + 'g';

        let weightGoalText = '';
        switch (app.userTargets.weightGoal) {
            case 'maintain': weightGoalText = 'ওজন ধরে রাখা'; break;
            case 'lose': weightGoalText = 'ওজন কমানো'; break;
            case 'gain': weightGoalText = 'ওজন বাড়ানো'; break;
        }
        elements.targetWeightDisplay.textContent = weightGoalText;
    }

    // ডায়েট চার্ট তৈরি
    function generateDietChart() {
        // গত ৭ দিনের ডেটা সংগ্রহ
        const dates = [];
        const calories = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            dates.push(formatShortDate(dateString));

            // তারিখের ডায়েরি এন্ট্রি পাওয়া
            const diaryEntry = app.diaryEntries[dateString] || { breakfast: [], lunch: [], dinner: [], snacks: [] };

            // মোট ক্যালরি গণনা
            let totalCalories = 0;
            ['breakfast', 'lunch', 'dinner', 'snacks'].forEach(meal => {
                diaryEntry[meal].forEach(food => {
                    totalCalories += food.calories;
                });
            });

            calories.push(totalCalories);
        }

        // গড় ক্যালরি গণনা
        const avgCalories = calories.reduce((sum, cal) => sum + cal, 0) / calories.length;

        // লক্ষ্য অর্জনের শতাংশ
        const goalAchievement = (avgCalories / app.userTargets.dailyCalorie) * 100;

        // তথ্য আপডেট
        elements.avgDailyCalories.textContent = Math.round(avgCalories);
        elements.chartTargetCalories.textContent = app.userTargets.dailyCalorie;
        elements.chartGoalAchievement.textContent = Math.round(goalAchievement) + '%';
        elements.chartDateRange.textContent = `তারিখ: গত ৭ দিন`;

        // সুপারিশ তৈরি
        generateRecommendations(avgCalories, goalAchievement);

        // চার্ট তৈরি
        createCalorieChart(dates, calories);
    }

    // সুপারিশ তৈরি
    function generateRecommendations(avgCalories, goalAchievement) {
        let recommendations = '';

        if (avgCalories === 0) {
            recommendations = '<p>ডেটা বিশ্লেষণের জন্য প্রথমে কিছু দিনের ডেটা যোগ করুন এবং তারপর "চার্ট তৈরি করুন" বাটন ক্লিক করুন।</p>';
        } else if (goalAchievement < 80) {
            recommendations = `
                <p>আপনার গড় ক্যালরি গ্রহণ আপনার লক্ষ্যের তুলনায় কম। কিছু পরামর্শ:</p>
                <ul>
                    <li>প্রোটিন সমৃদ্ধ খাবার (ডিম, মাছ, মুরগি) বেশি খান</li>
                    <li>স্বাস্থ্যকর ফ্যাট (বাদাম, অ্যাভোকাডো) যোগ করুন</li>
                    <li>স্ন্যাক্স হিসেবে ফল এবং বাদাম খান</li>
                    <li>দৈনিক লক্ষ্যমাত্রা পূরণে সাহায্য করতে পারে</li>
                </ul>
            `;
        } else if (goalAchievement > 120) {
            recommendations = `
                <p>আপনার গড় ক্যালরি গ্রহণ আপনার লক্ষ্যের তুলনায় বেশি। কিছু পরামর্শ:</p>
                <ul>
                    <li>প্রক্রিয়াজাত খাবার এবং মিষ্টি কম খান</li>
                    <li>ফাইবার সমৃদ্ধ খাবার (শাকসবজি, ফল) বেশি খান</li>
                    <li>ছোট প্লেটে খাবার নিন</li>
                    <li>প্রতিদিন পর্যাপ্ত পানি পান করুন</li>
                </ul>
            `;
        } else {
            recommendations = `
                <p>অভিনন্দন! আপনি আপনার ক্যালরি লক্ষ্য সফলভাবে অনুসরণ করছেন। কিছু পরামর্শ:</p>
                <ul>
                    <li>বিভিন্ন ধরনের পুষ্টিকর খাবার খান</li>
                    <li>নিয়মিত শারীরিক কার্যকলাপ করুন</li>
                    <li>পর্যাপ্ত ঘুমান</li>
                    <li>নিয়মিত আপনার ডায়েট চেক করুন</li>
                </ul>
            `;
        }

        elements.dietRecommendations.innerHTML = recommendations;
    }

    // ক্যালরি চার্ট তৈরি
    function createCalorieChart(dates, calories) {
        const ctx = elements.calorieChart.getContext('2d');

        // যদি আগের চার্ট থাকে তবে ধ্বংস করুন
        if (window.calorieChartInstance) {
            window.calorieChartInstance.destroy();
        }

        // নতুন চার্ট তৈরি
        window.calorieChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: dates,
                datasets: [{
                    label: 'ক্যালরি গ্রহণ',
                    data: calories,
                    backgroundColor: '#4CAF50',
                    borderColor: '#388E3C',
                    borderWidth: 1
                }, {
                    label: 'লক্ষ্য ক্যালরি',
                    data: Array(dates.length).fill(app.userTargets.dailyCalorie),
                    type: 'line',
                    borderColor: '#FF5722',
                    borderWidth: 2,
                    fill: false,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'ক্যালরি'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }

    // মডালে খাবার যোগ দেখান
    function showAddFoodToMealModal(meal) {
        const mealName = getMealName(meal);
        elements.modalTitle.textContent = `${mealName} এ খাবার যোগ করুন`;

        let modalContent = `
            <div class="search-box" style="margin-bottom: 20px;">
                <input type="text" id="modalSearchInput" placeholder="খাবারের নাম লিখুন...">
                <button id="modalSearchBtn" style="padding: 10px 15px;">
                    <i class="fas fa-search"></i>
                </button>
            </div>
            <div id="modalFoodResults" class="food-list" style="max-height: 300px; overflow-y: auto;">
        `;

        // খাবার ডাটাবেস থেকে খাবার দেখান
        app.foodDatabase.forEach(food => {
            modalContent += `
                <div class="food-list-item" style="margin-bottom: 10px;">
                    <div class="food-list-item-header">
                        <h4>${food.name}</h4>
                        <span>${food.calories} ক্যালরি</span>
                    </div>
                    <div class="food-list-item-nutrition">
                        <span>প্রোটিন: ${food.protein}g</span>
                        <span>কার্বস: ${food.carbs}g</span>
                        <span>ফ্যাট: ${food.fat}g</span>
                    </div>
                    <div class="food-list-item-actions">
                        <button class="add-to-meal-btn" data-id="${food.id}" data-meal="${meal}" style="width: 100%; padding: 8px;">
                            <i class="fas fa-plus"></i> ${mealName} এ যোগ করুন
                        </button>
                    </div>
                </div>
            `;
        });

        modalContent += `</div>`;

        elements.modalBody.innerHTML = modalContent;
        elements.foodModal.classList.add('active');

        // মডাল অনুসন্ধান
        const modalSearchInput = document.getElementById('modalSearchInput');
        const modalSearchBtn = document.getElementById('modalSearchBtn');
        const modalFoodResults = document.getElementById('modalFoodResults');

        modalSearchBtn.addEventListener('click', () => {
            const query = modalSearchInput.value.trim().toLowerCase();
            if (query) {
                const filteredFoods = app.foodDatabase.filter(food =>
                    food.name.toLowerCase().includes(query)
                );
                updateModalFoodResults(filteredFoods, meal);
            }
        });

        modalSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                modalSearchBtn.click();
            }
        });

        // খাবার যোগ বাটনে ইভেন্ট লিসেনার
        document.querySelectorAll('.add-to-meal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const foodId = parseInt(e.target.closest('button').getAttribute('data-id'));
                const mealType = e.target.closest('button').getAttribute('data-meal');
                addFoodToMeal(foodId, mealType);
            });
        });
    }

    // মডাল খাবার ফলাফল আপডেট
    function updateModalFoodResults(foods, meal) {
        const modalFoodResults = document.getElementById('modalFoodResults');
        const mealName = getMealName(meal);

        if (foods.length === 0) {
            modalFoodResults.innerHTML = '<p class="empty-state">কোনো ফলাফল পাওয়া যায়নি</p>';
            return;
        }

        let content = '';
        foods.forEach(food => {
            content += `
                <div class="food-list-item" style="margin-bottom: 10px;">
                    <div class="food-list-item-header">
                        <h4>${food.name}</h4>
                        <span>${food.calories} ক্যালরি</span>
                    </div>
                    <div class="food-list-item-nutrition">
                        <span>প্রোটিন: ${food.protein}g</span>
                        <span>কার্বস: ${food.carbs}g</span>
                        <span>ফ্যাট: ${food.fat}g</span>
                    </div>
                    <div class="food-list-item-actions">
                        <button class="add-to-meal-btn" data-id="${food.id}" data-meal="${meal}" style="width: 100%; padding: 8px;">
                            <i class="fas fa-plus"></i> ${mealName} এ যোগ করুন
                        </button>
                    </div>
                </div>
            `;
        });

        modalFoodResults.innerHTML = content;

        // নতুন বাটনে ইভেন্ট লিসেনার যোগ
        document.querySelectorAll('.add-to-meal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const foodId = parseInt(e.target.closest('button').getAttribute('data-id'));
                const mealType = e.target.closest('button').getAttribute('data-meal');
                addFoodToMeal(foodId, mealType);
            });
        });
    }

    // ডায়েরিতে খাবার যোগ
    function addFoodToMeal(foodId, mealType) {
        // খাবার খুঁজে বের করুন
        const food = app.foodDatabase.find(f => f.id === foodId);

        if (!food) {
            showMessage('খাবারটি পাওয়া যায়নি', 'error');
            return;
        }

        // নির্বাচিত তারিখের এন্ট্রি তৈরি করুন যদি না থাকে
        if (!app.diaryEntries[app.selectedDate]) {
            app.diaryEntries[app.selectedDate] = {
                breakfast: [],
                lunch: [],
                dinner: [],
                snacks: []
            };
        }

        // খাবার যোগ
        app.diaryEntries[app.selectedDate][mealType].push({
            ...food,
            addedDate: app.selectedDate,
            addedMeal: mealType
        });

        // লোকাল স্টোরেজে সেভ
        saveData();

        // ডায়েরি আপডেট
        updateDiary();

        // ড্যাশবোর্ড আপডেট
        if (app.selectedDate === app.currentDate) {
            updateDashboard();
        }

        // মডাল বন্ধ
        elements.foodModal.classList.remove('active');

        // সফলতা বার্তা
        showMessage(`খাবার ${getMealName(mealType)} তে যোগ করা হয়েছে!`, 'success');
    }

    // ডায়েরি থেকে খাবার সম্পাদনা
    function editFoodFromMeal(mealType, index) {
        // খাবার খুঁজে বের করুন
        const food = app.diaryEntries[app.selectedDate][mealType][index];

        // মডালে সম্পাদনা ফর্ম দেখান
        showEditFoodModal(food, mealType, index);
    }

    // ডায়েরি থেকে খাবার মুছুন
    function deleteFoodFromMeal(mealType, index) {
        if (confirm('আপনি কি নিশ্চিত যে আপনি এই খাবারটি মুছতে চান?')) {
            // খাবার মুছুন
            app.diaryEntries[app.selectedDate][mealType].splice(index, 1);

            // লোকাল স্টোরেজে সেভ
            saveData();

            // ডায়েরি আপডেট
            updateDiary();

            // ড্যাশবোর্ড আপডেট
            if (app.selectedDate === app.currentDate) {
                updateDashboard();
            }

            // বার্তা
            showMessage('খাবারটি মুছে ফেলা হয়েছে', 'success');
        }
    }

    // ডাটাবেস থেকে খাবার মুছুন
    function deleteFoodFromDatabase(foodId) {
        if (confirm('আপনি কি নিশ্চিত যে আপনি এই খাবারটি ডাটাবেস থেকে মুছতে চান?')) {
            // খাবার মুছুন
            const index = app.foodDatabase.findIndex(f => f.id === foodId);
            if (index !== -1) {
                app.foodDatabase.splice(index, 1);

                // লোকাল স্টোরেজে সেভ
                saveData();

                // খাবার তালিকা আপডেট
                updateMyFoodsList();

                // বার্তা
                showMessage('খাবারটি ডাটাবেস থেকে মুছে ফেলা হয়েছে', 'success');
            }
        }
    }

    // ডায়েরিতে খাবার যোগ মডাল
    function showAddToDiaryModal(foodId) {
        // খাবার খুঁজে বের করুন
        const food = app.foodDatabase.find(f => f.id === foodId);

        if (!food) {
            showMessage('খাবারটি পাওয়া যায়নি', 'error');
            return;
        }

        elements.modalTitle.textContent = 'ডায়েরিতে খাবার যোগ করুন';

        const modalContent = `
            <div class="food-info" style="margin-bottom: 20px;">
                <h4>${food.name}</h4>
                <p>পুষ্টিগুণ (প্রতি 100g):</p>
                <ul>
                    <li>ক্যালরি: ${food.calories}</li>
                    <li>প্রোটিন: ${food.protein}g</li>
                    <li>কার্বোহাইড্রেট: ${food.carbs}g</li>
                    <li>ফ্যাট: ${food.fat}g</li>
                </ul>
            </div>
            <form id="addToDiaryForm">
                <div class="form-group">
                    <label for="servingSize">সার্ভিং সাইজ (গ্রাম)</label>
                    <input type="number" id="servingSize" min="1" value="${food.serving}" required>
                </div>
                <div class="form-group">
                    <label for="selectMeal">খাবারের সময়</label>
                    <select id="selectMeal" required>
                        <option value="breakfast">সকালের নাস্তা</option>
                        <option value="lunch">দুপুরের খাবার</option>
                        <option value="dinner">রাতের খাবার</option>
                        <option value="snacks">স্ন্যাক্স</option>
                    </select>
                </div>
                <div class="form-buttons">
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-plus"></i> ডায়েরিতে যোগ করুন
                    </button>
                </div>
            </form>
        `;

        elements.modalBody.innerHTML = modalContent;
        elements.foodModal.classList.add('active');

        // ফর্ম সাবমিশন
        document.getElementById('addToDiaryForm').addEventListener('submit', (e) => {
            e.preventDefault();

            const servingSize = parseFloat(document.getElementById('servingSize').value);
            const mealType = document.getElementById('selectMeal').value;

            // সার্ভিং সাইজ অনুযায়ী পুষ্টিগুণ গণনা
            const servingRatio = servingSize / 100;
            const foodWithServing = {
                ...food,
                calories: Math.round(food.calories * servingRatio),
                protein: parseFloat((food.protein * servingRatio).toFixed(1)),
                carbs: parseFloat((food.carbs * servingRatio).toFixed(1)),
                fat: parseFloat((food.fat * servingRatio).toFixed(1)),
                serving: servingSize
            };

            // নির্বাচিত তারিখের এন্ট্রি তৈরি করুন যদি না থাকে
            if (!app.diaryEntries[app.currentDate]) {
                app.diaryEntries[app.currentDate] = {
                    breakfast: [],
                    lunch: [],
                    dinner: [],
                    snacks: []
                };
            }

            // খাবার যোগ
            app.diaryEntries[app.currentDate][mealType].push({
                ...foodWithServing,
                addedDate: app.currentDate,
                addedMeal: mealType
            });

            // লোকাল স্টোরেজে সেভ
            saveData();

            // ডায়েরি আপডেট
            updateDiary();

            // ড্যাশবোর্ড আপডেট
            updateDashboard();

            // মডাল বন্ধ
            elements.foodModal.classList.remove('active');

            // সফলতা বার্তা
            showMessage(`খাবার ${getMealName(mealType)} তে যোগ করা হয়েছে!`, 'success');
        });
    }

    // সম্পাদনা মডাল
    function showEditFoodModal(food, mealType, index) {
        elements.modalTitle.textContent = 'খাবার সম্পাদনা করুন';

        const modalContent = `
            <form id="editFoodForm">
                <div class="form-group">
                    <label for="editFoodName">খাবারের নাম</label>
                    <input type="text" id="editFoodName" value="${food.name}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="editCalories">ক্যালরি</label>
                        <input type="number" id="editCalories" value="${food.calories}" min="0" required>
                    </div>
                    <div class="form-group">
                        <label for="editServing">সার্ভিং (গ্রাম)</label>
                        <input type="number" id="editServing" value="${food.serving}" min="1" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="editProtein">প্রোটিন (g)</label>
                        <input type="number" id="editProtein" value="${food.protein}" min="0" step="0.1">
                    </div>
                    <div class="form-group">
                        <label for="editCarbs">কার্বোহাইড্রেট (g)</label>
                        <input type="number" id="editCarbs" value="${food.carbs}" min="0" step="0.1">
                    </div>
                </div>
                <div class="form-group">
                    <label for="editFat">ফ্যাট (g)</label>
                    <input type="number" id="editFat" value="${food.fat}" min="0" step="0.1">
                </div>
                <div class="form-buttons">
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-save"></i> পরিবর্তন সংরক্ষণ করুন
                    </button>
                    <button type="button" id="cancelEdit" class="btn-secondary">
                        <i class="fas fa-times"></i> বাতিল
                    </button>
                </div>
            </form>
        `;

        elements.modalBody.innerHTML = modalContent;
        elements.foodModal.classList.add('active');

        // ফর্ম সাবমিশন
        document.getElementById('editFoodForm').addEventListener('submit', (e) => {
            e.preventDefault();

            // আপডেটেড খাবার তথ্য
            const updatedFood = {
                ...food,
                name: document.getElementById('editFoodName').value,
                calories: parseInt(document.getElementById('editCalories').value),
                serving: parseInt(document.getElementById('editServing').value),
                protein: parseFloat(document.getElementById('editProtein').value) || 0,
                carbs: parseFloat(document.getElementById('editCarbs').value) || 0,
                fat: parseFloat(document.getElementById('editFat').value) || 0
            };

            // ডায়েরি আপডেট
            app.diaryEntries[app.selectedDate][mealType][index] = updatedFood;

            // লোকাল স্টোরেজে সেভ
            saveData();

            // ডায়েরি আপডেট
            updateDiary();

            // ড্যাশবোর্ড আপডেট
            if (app.selectedDate === app.currentDate) {
                updateDashboard();
            }

            // মডাল বন্ধ
            elements.foodModal.classList.remove('active');

            // সফলতা বার্তা
            showMessage('খাবার সম্পাদনা করা হয়েছে!', 'success');
        });

        // বাতিল বাটন
        document.getElementById('cancelEdit').addEventListener('click', () => {
            elements.foodModal.classList.remove('active');
        });
    }

    // বার্তা দেখান
    function showMessage(message, type) {
        // বার্তা এলিমেন্ট তৈরি
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.innerHTML = `
            <div class="message-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
            <button class="message-close">
                <i class="fas fa-times"></i>
            </button>
        `;

        // বার্তা স্টাইল
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#FF9800'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            animation: slideIn 0.3s ease;
        `;

        // বার্তা কন্টেন্ট স্টাইল
        const messageContent = messageEl.querySelector('.message-content');
        messageContent.style.display = 'flex';
        messageContent.style.alignItems = 'center';
        messageContent.style.gap = '10px';

        // বন্ধ বাটন
        const closeBtn = messageEl.querySelector('.message-close');
        closeBtn.style.background = 'none';
        closeBtn.style.border = 'none';
        closeBtn.style.color = 'white';
        closeBtn.style.cursor = 'pointer';
        closeBtn.style.fontSize = '16px';

        // বন্ধ বাটনে ইভেন্ট
        closeBtn.addEventListener('click', () => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        });

        // বার্তা যোগ
        document.body.appendChild(messageEl);

        // 5 সেকেন্ড পরে স্বয়ংক্রিয়ভাবে বন্ধ
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    if (messageEl.parentNode) {
                        messageEl.parentNode.removeChild(messageEl);
                    }
                }, 300);
            }
        }, 5000);

        // অ্যানিমেশন
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    // খাবারের নাম বাংলায়
    function getMealName(mealType) {
        switch (mealType) {
            case 'breakfast': return 'সকালের নাস্তা';
            case 'lunch': return 'দুপুরের খাবার';
            case 'dinner': return 'রাতের খাবার';
            case 'snacks': return 'স্ন্যাক্স';
            default: return 'অন্যান্য';
        }
    }

    // PWA সেটআপ
    function setupPWA() {
        // সার্ভিস ওয়ার্কার রেজিস্ট্রেশন
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('service-worker.js')
                    .then(registration => {
                        console.log('Service Worker registered with scope:', registration.scope);
                    })
                    .catch(error => {
                        console.log('Service Worker registration failed:', error);
                    });
            });
        }

        // অ্যাপ ইনস্টলেশন প্রম্পট
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            app.deferredPrompt = e;

            // ইনস্টলেশন প্রম্পট দেখান
            setTimeout(() => {
                elements.installPrompt.classList.add('show');
            }, 3000);
        });
    }

    // অ্যাপ ইনিশিয়ালাইজেশন শুরু
    initApp();

    // BMI এবং লক্ষ্য নির্ধারণ
    function calculateAndSetTargets() {
        // ইনপুট ভ্যালু
        const age = parseInt(elements.userAge.value);
        const gender = elements.userGender.value;
        const height = parseFloat(elements.userHeight.value);
        const weight = parseFloat(elements.userWeight.value);
        const activity = parseFloat(elements.activityLevel.value);
        const goal = elements.weightGoal.value;

        if (!age || !height || !weight) {
            showMessage('অনুগ্রহ করে বয়স, উচ্চতা এবং ওজন প্রদান করুন', 'error');
            return;
        }

        // BMI ক্যালকুলেশন
        const bmi = weight / ((height / 100) * (height / 100));
        let bmiStatus = '';
        let statusColor = '';

        if (bmi < 18.5) {
            bmiStatus = 'কম ওজন (Underweight)';
            statusColor = '#FF9800';
        } else if (bmi < 25) {
            bmiStatus = 'স্বাভাবিক (Normal)';
            statusColor = '#4CAF50';
        } else if (bmi < 30) {
            bmiStatus = 'অতিরিক্ত ওজন (Overweight)';
            statusColor = '#FF9800';
        } else {
            bmiStatus = 'স্থূলতা (Obese)';
            statusColor = '#F44336';
        }

        // BMR ক্যালকুলেশন (Mifflin-St Jeor)
        let bmr = 0;
        if (gender === 'male') {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
        } else {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
        }

        // TDEE (Total Daily Energy Expenditure)
        const tdee = bmr * activity;

        // লক্ষ্যের উপর ভিত্তি করে ক্যালরি নির্ধারণ
        let targetCalories = Math.round(tdee);
        if (goal === 'lose') {
            targetCalories -= 500;
        } else if (goal === 'gain') {
            targetCalories += 500;
        }

        // নূন্যতম ক্যালরি সীমা
        targetCalories = Math.max(1200, targetCalories);

        // ম্যাক্রোনিউট্রিয়েন্ট নির্ধারণ (শতাংশ হিসেবে: প্রোটিন ২৫%, ফ্যাট ২৫%, কার্বস ৫০%) // বা সাধারণ অনুপাত
        // প্রোটিন ~ 1.6g - 2.2g per kg (active), ~ 0.8g per kg (sedentary)
        // সিম্পল মেথড: ক্যালরির শতাংশ

        const proteinCal = targetCalories * 0.25;
        const fatCal = targetCalories * 0.25;
        const carbsCal = targetCalories * 0.50;

        const targetProtein = Math.round(proteinCal / 4);
        const targetFat = Math.round(fatCal / 9);
        const targetCarbs = Math.round(carbsCal / 4);

        // ইনপুট আপডেট করুন
        elements.dailyCalorieTarget.value = targetCalories;
        elements.calorieRange.value = targetCalories;
        elements.currentCalorieValue.textContent = targetCalories;
        elements.proteinTarget.value = targetProtein;
        elements.fatTarget.value = targetFat;
        elements.carbsTarget.value = targetCarbs;

        // ফলাফল দেখান
        elements.bmiResult.style.display = 'block';
        elements.bmiResult.innerHTML = `
            <h4>ফলাফল</h4>
            <div style="margin-bottom: 10px;">
                BMI: <span class="bmi-value">${bmi.toFixed(1)}</span> 
                <span class="bmi-status" style="color: ${statusColor}">(${bmiStatus})</span>
            </div>
            <div>
                সুপারিশকৃত ক্যালরি: <strong>${targetCalories}</strong> (দৈনিক)
            </div>
        `;

        showMessage('লক্ষ্যমাত্রা স্বয়ংক্রিয়ভাবে সেট করা হয়েছে! সংরক্ষণ করতে "লক্ষ্য সংরক্ষণ করুন" বাটন চাপুন।', 'success');
    }

    // পুষ্টি ক্যালকুলেটর হ্যান্ডলার
    let calculatedTargets = null;

    // লক্ষ্য স্লাইডার আপডেট ফাংশন
    function updateGoalDisplay() {
        const goalRange = document.getElementById('calcGoalRange');
        const goalIcon = document.getElementById('goalIcon');
        const goalText = document.getElementById('goalText');
        const goalCalories = document.getElementById('goalCalories');
        const goalDisplay = document.querySelector('.goal-value-display');

        if (!goalRange || !goalIcon || !goalText || !goalCalories || !goalDisplay) return;

        const value = parseInt(goalRange.value);
        let icon = '';
        let text = '';
        let calories = '';
        let className = '';

        if (value < -100) {
            // ওজন কমানো
            const weeklyLoss = Math.abs(value) / 1000; // kg per week
            icon = '<i class="fas fa-arrow-down"></i>';
            text = `ওজন কমান (সপ্তাহে ${weeklyLoss.toFixed(1)} কেজি)`;
            calories = `${value} ক্যালরি/দিন`;
            className = 'lose';
        } else if (value > 100) {
            // ওজন বাড়ানো
            const weeklyGain = value / 1000; // kg per week
            icon = '<i class="fas fa-arrow-up"></i>';
            text = `ওজন বাড়ান (সপ্তাহে ${weeklyGain.toFixed(1)} কেজি)`;
            calories = `+${value} ক্যালরি/দিন`;
            className = 'gain';
        } else {
            // ওজন ধরে রাখা
            icon = '<i class="fas fa-balance-scale"></i>';
            text = 'ওজন ধরে রাখা';
            calories = '০ ক্যালরি সমন্বয়';
            className = 'maintain';
        }

        goalIcon.innerHTML = icon;
        goalText.textContent = text;
        goalCalories.textContent = calories;

        // ক্লাস আপডেট
        goalDisplay.className = 'goal-value-display ' + className;
    }

    function handleCalculatorSubmit(e) {
        e.preventDefault();

        // ফর্ম ডেটা সংগ্রহ
        const age = parseInt(document.getElementById('calcAge').value);
        const gender = document.getElementById('calcGender').value;
        const height = parseFloat(document.getElementById('calcHeight').value);
        const weight = parseFloat(document.getElementById('calcWeight').value);
        const activity = parseFloat(document.getElementById('calcActivity').value);
        const sleep = parseFloat(document.getElementById('calcSleep').value);
        const goalValue = parseInt(document.getElementById('calcGoalRange').value); // স্লাইডার মান

        // লক্ষ্য নির্ধারণ
        let goal = 'maintain';
        if (goalValue < -100) {
            goal = 'lose';
        } else if (goalValue > 100) {
            goal = 'gain';
        }

        // BMI গণনা
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);

        // BMI স্ট্যাটাস
        let bmiStatus = '';
        let bmiColor = '';
        if (bmi < 18.5) {
            bmiStatus = 'কম ওজন';
            bmiColor = '#FF9800';
        } else if (bmi < 25) {
            bmiStatus = 'স্বাভাবিক';
            bmiColor = '#4CAF50';
        } else if (bmi < 30) {
            bmiStatus = 'অতিরিক্ত ওজন';
            bmiColor = '#FF9800';
        } else {
            bmiStatus = 'স্থূলতা';
            bmiColor = '#F44336';
        }

        // BMR গণনা (Mifflin-St Jeor Equation)
        let bmr = 0;
        if (gender === 'male') {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
        } else {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
        }

        // ঘুমের প্রভাব (কম ঘুম মেটাবলিজম কমায়)
        let sleepFactor = 1.0;
        if (sleep < 6) {
            sleepFactor = 0.95; // কম ঘুম = কম মেটাবলিজম
        } else if (sleep > 9) {
            sleepFactor = 0.98; // অতিরিক্ত ঘুম = সামান্য কম মেটাবলিজম
        }

        bmr = bmr * sleepFactor;

        // TDEE (Total Daily Energy Expenditure)
        const tdee = bmr * activity;

        // লক্ষ্যের উপর ভিত্তি করে ক্যালরি নির্ধারণ (স্লাইডার মান ব্যবহার করে)
        let targetCalories = Math.round(tdee) + goalValue;

        // নূন্যতম ক্যালরি সীমা
        targetCalories = Math.max(1200, targetCalories);

        // ম্যাক্রোনিউট্রিয়েন্ট নির্ধারণ
        let proteinPercentage = 0.25;
        let fatPercentage = 0.25;
        let carbsPercentage = 0.50;

        // লক্ষ্যের উপর ভিত্তি করে ম্যাক্রো সমন্বয়
        if (goal === 'lose') {
            proteinPercentage = 0.30; // বেশি প্রোটিন ওজন কমাতে সাহায্য করে
            fatPercentage = 0.25;
            carbsPercentage = 0.45;
        } else if (goal === 'gain') {
            proteinPercentage = 0.25;
            fatPercentage = 0.25;
            carbsPercentage = 0.50;
        }

        const proteinCal = targetCalories * proteinPercentage;
        const fatCal = targetCalories * fatPercentage;
        const carbsCal = targetCalories * carbsPercentage;

        const targetProtein = Math.round(proteinCal / 4); // প্রোটিন = 4 ক্যালরি/গ্রাম
        const targetFat = Math.round(fatCal / 9); // ফ্যাট = 9 ক্যালরি/গ্রাম
        const targetCarbs = Math.round(carbsCal / 4); // কার্বস = 4 ক্যালরি/গ্রাম

        // ফলাফল সংরক্ষণ
        calculatedTargets = {
            calories: targetCalories,
            protein: targetProtein,
            carbs: targetCarbs,
            fat: targetFat,
            goal: goal
        };

        // ফলাফল প্রদর্শন
        displayCalculatorResults(bmi, bmiStatus, bmiColor, bmr, targetCalories, targetProtein, targetCarbs, targetFat, goal, sleep);

        // ফলাফল সেকশন দেখান
        document.getElementById('calculatorResults').style.display = 'block';

        // স্ক্রল করে ফলাফলে নিয়ে যান
        document.getElementById('calculatorResults').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function displayCalculatorResults(bmi, bmiStatus, bmiColor, bmr, calories, protein, carbs, fat, goal, sleep) {
        // BMI
        document.getElementById('resultBMI').textContent = bmi.toFixed(1);
        const bmiStatusElement = document.getElementById('resultBMIStatus');
        bmiStatusElement.textContent = bmiStatus;
        bmiStatusElement.style.color = bmiColor;

        // BMR
        document.getElementById('resultBMR').textContent = Math.round(bmr) + ' ক্যালরি';

        // ক্যালরি
        document.getElementById('resultCalories').textContent = calories + ' ক্যালরি';

        // ম্যাক্রোস
        document.getElementById('resultProtein').textContent = protein + 'g';
        document.getElementById('resultCarbs').textContent = carbs + 'g';
        document.getElementById('resultFat').textContent = fat + 'g';

        // সুপারিশ তৈরি
        generateCalculatorRecommendations(bmi, goal, sleep);
    }

    function generateCalculatorRecommendations(bmi, goal, sleep) {
        const recommendationsDiv = document.getElementById('calculatorRecommendations');
        let recommendations = '<ul>';

        // BMI ভিত্তিক সুপারিশ
        if (bmi < 18.5) {
            recommendations += '<li>আপনার ওজন কম। পুষ্টিকর খাবার এবং প্রোটিন সমৃদ্ধ খাবার বেশি খান।</li>';
            recommendations += '<li>নিয়মিত শক্তি প্রশিক্ষণ ব্যায়াম করুন।</li>';
        } else if (bmi >= 30) {
            recommendations += '<li>আপনার ওজন বেশি। স্বাস্থ্যকর খাবার এবং নিয়মিত ব্যায়াম করুন।</li>';
            recommendations += '<li>প্রক্রিয়াজাত খাবার এবং চিনি কমান।</li>';
        } else if (bmi >= 25) {
            recommendations += '<li>আপনার ওজন সামান্য বেশি। সুষম খাবার এবং নিয়মিত ব্যায়াম করুন।</li>';
        } else {
            recommendations += '<li>আপনার ওজন স্বাভাবিক। এই অবস্থা বজায় রাখুন।</li>';
        }

        // লক্ষ্য ভিত্তিক সুপারিশ
        if (goal === 'lose') {
            recommendations += '<li>ওজন কমাতে: প্রোটিন সমৃদ্ধ খাবার খান এবং কার্বোহাইড্রেট কমান।</li>';
            recommendations += '<li>প্রতিদিন কমপক্ষে ৩০ মিনিট কার্ডিও ব্যায়াম করুন।</li>';
            recommendations += '<li>পর্যাপ্ত পানি পান করুন (দিনে ২-৩ লিটার)।</li>';
        } else if (goal === 'gain') {
            recommendations += '<li>ওজন বাড়াতে: ক্যালরি ঘন খাবার এবং প্রোটিন বেশি খান।</li>';
            recommendations += '<li>শক্তি প্রশিক্ষণ ব্যায়াম করুন।</li>';
            recommendations += '<li>দিনে ৫-৬ বার ছোট খাবার খান।</li>';
        } else {
            recommendations += '<li>ওজন ধরে রাখতে: সুষম খাবার খান এবং নিয়মিত ব্যায়াম করুন।</li>';
        }

        // ঘুম ভিত্তিক সুপারিশ
        if (sleep < 6) {
            recommendations += '<li><strong>গুরুত্বপূর্ণ:</strong> আপনার ঘুম কম। প্রতিদিন ৭-৮ ঘন্টা ঘুমান। কম ঘুম ওজন বৃদ্ধি এবং মেটাবলিজম কমাতে পারে।</li>';
        } else if (sleep > 9) {
            recommendations += '<li>আপনার ঘুম বেশি। ৭-৮ ঘন্টা ঘুম যথেষ্ট।</li>';
        } else {
            recommendations += '<li>আপনার ঘুমের সময় ভালো। এটি বজায় রাখুন।</li>';
        }

        // সাধারণ সুপারিশ
        recommendations += '<li>প্রতিদিন বিভিন্ন রঙের শাকসবজি এবং ফল খান।</li>';
        recommendations += '<li>প্রক্রিয়াজাত খাবার এবং ফাস্ট ফুড এড়িয়ে চলুন।</li>';
        recommendations += '<li>নিয়মিত আপনার অগ্রগতি ট্র্যাক করুন।</li>';

        recommendations += '</ul>';
        recommendationsDiv.innerHTML = recommendations;
    }

    function applyCalculatedNutritionTargets() {
        if (!calculatedTargets) {
            showMessage('প্রথমে ক্যালকুলেটর ব্যবহার করে লক্ষ্য গণনা করুন।', 'error');
            return;
        }

        // ম্যানুয়াল ফর্মে মান সেট করুন
        elements.dailyCalorieTarget.value = calculatedTargets.calories;
        elements.calorieRange.value = calculatedTargets.calories;
        elements.currentCalorieValue.textContent = calculatedTargets.calories;
        elements.proteinTarget.value = calculatedTargets.protein;
        elements.carbsTarget.value = calculatedTargets.carbs;
        elements.fatTarget.value = calculatedTargets.fat;

        // ওজন লক্ষ্য সেট করুন
        elements.weightGoal.value = calculatedTargets.goal;

        // স্ক্রল করে ম্যানুয়াল ফর্মে নিয়ে যান
        elements.targetForm.scrollIntoView({ behavior: 'smooth', block: 'start' });

        showMessage('লক্ষ্যগুলি ম্যানুয়াল ফর্মে প্রয়োগ করা হয়েছে। এখন "লক্ষ্য সংরক্ষণ করুন" বাটন চাপুন।', 'success');
    }
});