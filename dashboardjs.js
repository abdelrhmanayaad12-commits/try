/* =========================
   1. SIDEBAR MENU
========================= */

const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", function () {

    document.body.classList.toggle("sidebar-collapsed");

});


/* =========================
   2. STATISTICS BUTTON
========================= */

const checkBtn = document.getElementById("checkBtn");

const statsMessage = document.getElementById("statsMessage");

checkBtn.addEventListener("click", function () {

    statsMessage.textContent =
        "Statistics updated successfully!";

});


/* =========================
   3. PROGRESS CIRCLE
========================= */

const percentage = 45;

const progressCircle =
    document.querySelector(".progress-circle");

const percentageText =
    document.getElementById("percentage");


function updateProgress(value) {

    const safeValue = Math.min(100, Math.max(0, value));

    progressCircle.style.background = `
        conic-gradient(
            #F59E0B 0% ${safeValue}%,
            #193B5B ${safeValue}% 100%
        )
    `;

    percentageText.textContent = safeValue + "%";

}

updateProgress(percentage);


/* =========================
   4. BAR CHART
========================= */

const canvas = document.getElementById("resultChart");

const ctx = canvas.getContext("2d");


const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP"
];


const data2019 = [
    20, 27, 19, 25, 37, 26, 37, 27, 33
];


const data2020 = [
    38, 44, 33, 16, 30, 47, 20, 24, 20
];


function drawChart() {

    const rect = canvas.getBoundingClientRect();

    const width = rect.width;

    const height = rect.height;

    if (width === 0 || height === 0) return;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;

    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, width, height);


    // CHART DIMENSIONS

    const left = 35;

    const right = 15;

    const top = 15;

    const bottom = 35;


    const chartWidth = width - left - right;

    const chartHeight = height - top - bottom;


    // GRID LINES

    ctx.font = "11px Arial";

    ctx.textAlign = "right";

    ctx.fillStyle = "#64748B";


    for (let i = 10; i <= 50; i += 10) {

        const y = top + chartHeight -
            (i / 50) * chartHeight;

        ctx.beginPath();

        ctx.strokeStyle = "#E2E8F0";

        ctx.lineWidth = 1;

        ctx.moveTo(left, y);

        ctx.lineTo(width - right, y);

        ctx.stroke();

        ctx.fillText(i, left - 8, y + 4);

    }


    // BAR DIMENSIONS

    const groupWidth = chartWidth / months.length;

    const barWidth = Math.min(18, groupWidth * 0.3);


    // DRAW BARS

    months.forEach((month, index) => {

        const center =
            left + groupWidth * (index + 0.5);


        const height2019 =
            (data2019[index] / 50) * chartHeight;


        const height2020 =
            (data2020[index] / 50) * chartHeight;


        // 2019 ORANGE BAR

        ctx.fillStyle = "#F59E0B";

        ctx.fillRect(

            center - barWidth - 2,

            top + chartHeight - height2019,

            barWidth,

            height2019

        );


        // 2020 BLUE BAR

        ctx.fillStyle = "#193B5B";

        ctx.fillRect(

            center + 2,

            top + chartHeight - height2020,

            barWidth,

            height2020

        );


        // MONTH LABELS

        ctx.fillStyle = "#64748B";

        ctx.textAlign = "center";

        ctx.font = "10px Arial";

        ctx.fillText(

            month,

            center,

            height - 10

        );

    });


}


/* =========================
   5. DRAW CHART
========================= */

drawChart();


/* =========================
   6. RESPONSIVE CHART
========================= */

window.addEventListener("resize", drawChart);


/* =========================
   7. CHART BUTTON
========================= */

const chartBtn = document.getElementById("chartBtn");

chartBtn.addEventListener("click", function () {

    drawChart();

});