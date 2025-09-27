document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ตั้งค่าโปรแกรม ---
    // เพิ่มรายการท่าและวิดีโอของคุณที่นี่
    const exercises = [
        { title: 'ท่าที่ 1: แก้ลมในแขน', videoSrc: 'video1.mp4' },
        { title: 'ท่าที่ 2: บริหารกล้ามเนื้อคอ', videoSrc: 'video2.mp4' },
        { title: 'ท่าที่ 3: แก้ปวดเมื่อยบั้นเอว', videoSrc: 'video3.mp4' }
        // เพิ่มท่าอื่นๆ ต่อได้เลย
    ];

    const TIMER_DURATION = 30; // ระยะเวลาแต่ละท่า (วินาที)

    // --- 2. ดึงองค์ประกอบจาก HTML ---
    const exerciseTitleEl = document.getElementById('exercise-title');
    const exerciseVideoEl = document.getElementById('exercise-video');
    const timerDisplayEl = document.getElementById('timer-display');
    const nextBtn = document.getElementById('next-btn');

    // --- 3. ตัวแปรสำหรับควบคุมสถานะ ---
    let currentExerciseIndex = 0;
    let timerInterval;
    let timeLeft = TIMER_DURATION;

    // --- 4. ฟังก์ชันหลัก ---

    // ฟังก์ชันสำหรับโหลดท่ากายบริหาร
    function loadExercise(index) {
        const exercise = exercises[index];
        exerciseTitleEl.textContent = exercise.title;
        exerciseVideoEl.src = exercise.videoSrc;
        exerciseVideoEl.play();
        
        resetTimer();
        startTimer();
    }

    // ฟังก์ชันสำหรับเริ่มนับถอยหลัง
    function startTimer() {
        nextBtn.classList.add('hidden'); // ซ่อนปุ่ม "ท่าถัดไป"
        
        timerInterval = setInterval(() => {
            timeLeft--;
            timerDisplayEl.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerDisplayEl.textContent = 'พัก!';
                nextBtn.classList.remove('hidden'); // แสดงปุ่ม "ท่าถัดไป"
                
                // (ทางเลือก) สามารถเพิ่มเสียงแจ้งเตือนเมื่อหมดเวลาได้
                // new Audio('alert.mp3').play(); 
            }
        }, 1000);
    }

    // ฟังก์ชันสำหรับรีเซ็ตตัวจับเวลา
    function resetTimer() {
        clearInterval(timerInterval);
        timeLeft = TIMER_DURATION;
        timerDisplayEl.textContent = timeLeft;
    }

    // --- 5. การทำงานของปุ่ม ---
    
    // เมื่อกดปุ่ม "ท่าถัดไป"
    nextBtn.addEventListener('click', () => {
        currentExerciseIndex++;
        if (currentExerciseIndex < exercises.length) {
            loadExercise(currentExerciseIndex);
        } else {
            // เมื่อทำครบทุกท่าแล้ว
            exerciseTitleEl.textContent = 'ยอดเยี่ยม! คุณทำครบแล้ว';
            exerciseVideoEl.style.display = 'none'; // ซ่อนวิดีโอ
            timerDisplayEl.textContent = '🎉';
            nextBtn.classList.add('hidden');
        }
    });

    // --- 6. เริ่มโปรแกรมครั้งแรก ---
    loadExercise(currentExerciseIndex);
});