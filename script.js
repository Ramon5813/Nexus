// ========================================
// NEXUS CORE SYSTEM V4
// ========================================


// ========================================
// LOGIN
// ========================================

let userName =
    localStorage.getItem("nexus_user");

if (!userName) {

    userName = prompt(
        "Bem-vindo ao NEXUS.\nDigite seu nome:"
    );

    if (userName) {

        localStorage.setItem(
            "nexus_user",
            userName
        );
    }
}

const welcomeText =
    document.getElementById("welcomeText");

if (welcomeText && userName) {

    welcomeText.textContent =
        "WELCOME BACK, " +
        userName.toUpperCase();
}


// ========================================
// DATA
// ========================================

const now = new Date();

const today =
    now.toLocaleDateString("pt-BR");

const currentDateElement =
    document.getElementById("currentDate");

if (currentDateElement) {

    currentDateElement.textContent =
        today;
}


// ========================================
// SISTEMA DE SEMANA
// ========================================

function getMondayWeek(date) {

    const current =
        new Date(date);

    current.setHours(0, 0, 0, 0);

    current.setDate(
        current.getDate() +
        4 -
        (current.getDay() || 7)
    );

    const yearStart =
        new Date(
            current.getFullYear(),
            0,
            1
        );

    const weekNo =
        Math.ceil(
            (
                (
                    (
                        current - yearStart
                    ) / 86400000
                ) + 1
            ) / 7
        );

    return weekNo;
}

const currentWeek =
    getMondayWeek(now);

const currentYear =
    now.getFullYear();

const savedWeek =
    localStorage.getItem("nexus_week");

const savedYear =
    localStorage.getItem("nexus_year");


// RESET SEMANAL
if (
    String(savedWeek) !==
    String(currentWeek)
    ||
    String(savedYear) !==
    String(currentYear)
) {

    localStorage.removeItem(
        "nexus_progress"
    );

    localStorage.setItem(
        "nexus_week",
        currentWeek
    );

    localStorage.setItem(
        "nexus_year",
        currentYear
    );
}


// ========================================
// RESET DIÁRIO ÁGUA
// ========================================

const savedDay =
    localStorage.getItem(
        "nexus_last_day"
    );

if (savedDay !== today) {

    localStorage.setItem(
        "nexus_water",
        0
    );

    localStorage.setItem(
        "nexus_last_day",
        today
    );
}


// ========================================
// PROGRESSO
// ========================================

const finishButtons =
    document.querySelectorAll(
        ".finish-btn"
    );

const progressFill =
    document.getElementById(
        "progressFill"
    );

const progressPercent =
    document.getElementById(
        "progressPercent"
    );

const completedWorkouts =
    document.getElementById(
        "completedWorkouts"
    );

let completedDays =
    JSON.parse(
        localStorage.getItem(
            "nexus_progress"
        )
    ) || [];


finishButtons.forEach(function(button) {

    const card =
        button.closest(
            ".training-card"
        );

    if (!card) return;

    const day =
        card.dataset.day;

    if (
        completedDays.includes(day)
    ) {

        card.classList.add(
            "completed"
        );

        button.textContent =
            "CONCLUÍDO";
    }

    button.addEventListener(
        "click",
        function() {

            if (
                !completedDays.includes(day)
            ) {

                completedDays.push(day);

                card.classList.add(
                    "completed"
                );

                button.textContent =
                    "CONCLUÍDO";

                saveHistory(card);

            } else {

                completedDays =
                    completedDays.filter(
                        function(item) {

                            return item !== day;
                        }
                    );

                card.classList.remove(
                    "completed"
                );

                button.textContent =
                    "CONCLUIR";
            }

            localStorage.setItem(
                "nexus_progress",
                JSON.stringify(
                    completedDays
                )
            );

            updateProgress();
        }
    );
});


function updateProgress() {

    const totalDays = 7;

    const percent =
        Math.round(
            (
                completedDays.length /
                totalDays
            ) * 100
        );

    if (progressFill) {

        progressFill.style.width =
            percent + "%";
    }

    if (progressPercent) {

        progressPercent.textContent =
            percent + "%";
    }

    if (completedWorkouts) {

        completedWorkouts.textContent =
            completedDays.length;
    }
}

updateProgress();


// ========================================
// ÁGUA
// ========================================

const waterButtons =
    document.querySelectorAll(
        ".water-btn"
    );

const waterValue =
    document.getElementById(
        "waterValue"
    );

const waterFill =
    document.getElementById(
        "waterFill"
    );

let waterAmount =
    Number(
        localStorage.getItem(
            "nexus_water"
        )
    ) || 0;

updateWater();


waterButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            const value =
                Number(
                    button.dataset.water
                );

            waterAmount += value;

            if (waterAmount > 3000) {

                waterAmount = 3000;
            }

            localStorage.setItem(
                "nexus_water",
                waterAmount
            );

            updateWater();
        }
    );
});


function updateWater() {

    if (waterValue) {

        waterValue.textContent =
            waterAmount + "ml";
    }

    if (waterFill) {

        const percent =
            (
                waterAmount / 3000
            ) * 100;

        waterFill.style.width =
            percent + "%";
    }
}


// ========================================
// PESO SEMANAL
// ========================================

const weightInput =
    document.getElementById(
        "weightInput"
    );

const saveWeightBtn =
    document.getElementById(
        "saveWeightBtn"
    );

const weightUpdateInfo =
    document.getElementById(
        "weightUpdateInfo"
    );

const lastWeightWeek =
    localStorage.getItem(
        "nexus_weight_week"
    );


if (saveWeightBtn) {

    saveWeightBtn.addEventListener(
        "click",
        function() {

            if (
                String(lastWeightWeek)
                ===
                String(currentWeek)
            ) {

                if (
                    weightUpdateInfo
                ) {

                    weightUpdateInfo.textContent =
                        "Peso já atualizado esta semana";
                }

                return;
            }

            const weight =
                weightInput.value;

            if (!weight) return;

            localStorage.setItem(
                "nexus_weight",
                weight
            );

            localStorage.setItem(
                "nexus_weight_week",
                currentWeek
            );

            if (
                weightUpdateInfo
            ) {

                weightUpdateInfo.textContent =
                    "Peso salvo: " +
                    weight +
                    "kg";
            }

            updateChart(weight);
        }
    );
}


// ========================================
// PERSISTÊNCIA CARDIO
// ========================================

const cardioInputs =
    document.querySelectorAll(
        ".km-input, .time-input"
    );


// LOAD
cardioInputs.forEach(function(input, index) {

    const saved =
        localStorage.getItem(
            "nexus_input_" + index
        );

    if (saved) {

        input.value = saved;
    }

    input.addEventListener(
        "input",
        function() {

            localStorage.setItem(
                "nexus_input_" + index,
                input.value
            );
        }
    );
});


// ========================================
// TIMER
// ========================================

const timerDisplay =
    document.getElementById(
        "timerDisplay"
    );

const startTimer =
    document.getElementById(
        "startTimer"
    );

const resetTimer =
    document.getElementById(
        "resetTimer"
    );

let timer = 30;

let timerInterval = null;

let timerRunning = false;


function updateTimerDisplay() {

    if (!timerDisplay) return;

    const seconds =
        String(timer).padStart(
            2,
            "0"
        );

    timerDisplay.textContent =
        "00:" + seconds;
}

updateTimerDisplay();


if (startTimer) {

    startTimer.addEventListener(
        "click",
        function() {

            if (timerRunning) return;

            timerRunning = true;

            timerInterval =
                setInterval(
                    function() {

                        timer--;

                        updateTimerDisplay();

                        if (timer <= 0) {

                            clearInterval(
                                timerInterval
                            );

                            timerRunning = false;

                            timer = 30;

                            updateTimerDisplay();

                            alert(
                                "ROUND FINALIZADO"
                            );
                        }

                    },
                    1000
                );
        }
    );
}


if (resetTimer) {

    resetTimer.addEventListener(
        "click",
        function() {

            clearInterval(
                timerInterval
            );

            timerRunning = false;

            timer = 30;

            updateTimerDisplay();
        }
    );
}


// ========================================
// CALENDÁRIO
// ========================================

const calendarGrid =
    document.getElementById(
        "calendarGrid"
    );

const weekDays = [
    "DOM",
    "SEG",
    "TER",
    "QUA",
    "QUI",
    "SEX",
    "SÁB"
];

generateWeek();


function generateWeek() {

    if (!calendarGrid) return;

    calendarGrid.innerHTML = "";

    const todayDate =
        new Date();

    const first =
        todayDate.getDate() -
        todayDate.getDay();

    for (let i = 0; i < 7; i++) {

        const day =
            new Date(todayDate);

        day.setDate(first + i);

        const div =
            document.createElement("div");

        div.classList.add(
            "calendar-day"
        );

        if (
            day.toDateString()
            ===
            todayDate.toDateString()
        ) {

            div.classList.add(
                "today"
            );
        }

        div.innerHTML =
            "<span>" +
            weekDays[i] +
            "</span>" +
            "<strong>" +
            day.getDate() +
            "</strong>";

        calendarGrid.appendChild(div);
    }
}


// ========================================
// METAS
// ========================================

const goalKm =
    document.getElementById(
        "goalKm"
    );

const goalWorkout =
    document.getElementById(
        "goalWorkout"
    );

const goalWater =
    document.getElementById(
        "goalWater"
    );

if (goalKm) {

    goalKm.value =
        localStorage.getItem(
            "goal_km"
        ) || "";
}

if (goalWorkout) {

    goalWorkout.value =
        localStorage.getItem(
            "goal_workout"
        ) || "";
}

if (goalWater) {

    goalWater.value =
        localStorage.getItem(
            "goal_water"
        ) || "";
}


const goalButtons =
    document.querySelectorAll(
        ".save-goal-btn"
    );

goalButtons.forEach(function(button, index) {

    button.addEventListener(
        "click",
        function() {

            if (
                index === 0 &&
                goalKm
            ) {

                localStorage.setItem(
                    "goal_km",
                    goalKm.value
                );
            }

            if (
                index === 1 &&
                goalWorkout
            ) {

                localStorage.setItem(
                    "goal_workout",
                    goalWorkout.value
                );
            }

            if (
                index === 2 &&
                goalWater
            ) {

                localStorage.setItem(
                    "goal_water",
                    goalWater.value
                );
            }

            alert(
                "Meta salva."
            );
        }
    );
});


// ========================================
// HISTÓRICO
// ========================================

const historyTable =
    document.getElementById(
        "historyTable"
    );


function saveHistory(card) {

    const history =
        JSON.parse(
            localStorage.getItem(
                "nexus_history"
            )
        ) || [];

    const kmInput =
        card.querySelector(
            ".km-input"
        );

    const timeInput =
        card.querySelector(
            ".time-input"
        );

    const km =
        kmInput ?
        kmInput.value :
        "-";

    const time =
        timeInput ?
        timeInput.value :
        "-";

    const weight =
        localStorage.getItem(
            "nexus_weight"
        ) || "-";

    const title =
        card.querySelector("h5");

    history.push({

        date: today,

        workout:
            title ?
            title.textContent :
            "Treino",

        km: km,

        time: time,

        water:
            waterAmount + "ml",

        weight:
            weight + "kg"
    });

    localStorage.setItem(
        "nexus_history",
        JSON.stringify(history)
    );

    loadHistory();
}


function loadHistory() {

    if (!historyTable) return;

    const history =
        JSON.parse(
            localStorage.getItem(
                "nexus_history"
            )
        ) || [];

    historyTable.innerHTML = "";

    history.forEach(function(item) {

        const row =
            document.createElement("tr");

        row.innerHTML =
            "<td>" + item.date + "</td>" +
            "<td>" + item.workout + "</td>" +
            "<td>" + item.km + "</td>" +
            "<td>" + item.water + "</td>" +
            "<td>" + item.weight + "</td>";

        historyTable.appendChild(row);
    });
}

loadHistory();


// ========================================
// GRÁFICO
// ========================================

const chartCanvas =
    document.getElementById(
        "progressChart"
    );

let chart = null;


function createChart() {

    if (
        !chartCanvas ||
        typeof Chart ===
        "undefined"
    ) {
        return;
    }

    chart = new Chart(
        chartCanvas,
        {

            type: "line",

            data: {

                labels: [
                    "SEM 1",
                    "SEM 2",
                    "SEM 3",
                    "SEM 4"
                ],

                datasets: [
                    {
                        label: "Peso",

                        data: [
                            82,
                            81.5,
                            81,
                            80.6
                        ],

                        borderWidth: 3,

                        tension: 0.4
                    }
                ]
            },

            options: {

                responsive: true,

                plugins: {

                    legend: {

                        labels: {
                            color:
                                "#ffffff"
                        }
                    }
                },

                scales: {

                    x: {

                        ticks: {
                            color:
                                "#ffffff"
                        }
                    },

                    y: {

                        ticks: {
                            color:
                                "#ffffff"
                        }
                    }
                }
            }
        }
    );
}

createChart();


function updateChart(weight) {

    if (!chart) return;

    chart.data.datasets[0]
    .data.push(Number(weight));

    chart.update();
}


// ========================================
// SOM
// ========================================

const clickSound =
    document.getElementById(
        "clickSound"
    );

const allButtons =
    document.querySelectorAll(
        "button"
    );

allButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            if (!clickSound) return;

            clickSound.currentTime = 0;

            clickSound.volume = 0.3;

            clickSound.play();
        }
    );
});
// ========================================
// MENU NAVEGAÇÃO
// ========================================

const menuButtons =
    document.querySelectorAll(
        ".menu-btn"
    );

menuButtons.forEach(function(button) {

    button.addEventListener(
        "click",
        function() {

            // REMOVE ACTIVE
            menuButtons.forEach(function(btn) {

                btn.classList.remove(
                    "active"
                );
            });

            // ACTIVE ATUAL
            button.classList.add(
                "active"
            );

            // TARGET
            const targetId =
                button.dataset.target;

            const target =
                document.getElementById(
                    targetId
                );

            if (target) {

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"
                });
            }
        }
    );
});