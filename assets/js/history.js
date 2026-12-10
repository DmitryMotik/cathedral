const check_btn = document.getElementById('check-quiz-btn');
const result = document.getElementById('quiz-result');

const score_save = localStorage.getItem('strelka_quiz_score');
if (score_save && result) {
    result.textContent = 'Ваш прошлый результат: ' + score_save + ' из 5';
}

if (check_btn) {
    check_btn.addEventListener('click', function () {
        let score = 0;
        const ans1 = document.querySelector('input[name="q1"]:checked');
        const ans2 = document.querySelector('input[name="q2"]:checked');
        const ans3 = document.querySelector('input[name="q3"]:checked');
        const ans4 = document.querySelector('input[name="q4"]:checked');
        const ans5 = document.querySelector('input[name="q5"]:checked')

        if (ans1 && ans1.value === '1') {
            score = score + 1;
        }
        if (ans2 && ans2.value === '1') {
            score = score + 1;
        }
        if (ans3 && ans3.value === '1') {
            score = score + 1;
        }
        if (ans4 && ans4.value === '1') {
            score = score + 1;
        }
        if (ans5 && ans5.value === '1') {
            score = score + 1
        }
        result.textContent = 'Вы набрали баллов: ' + score + ' из 5';

        localStorage.setItem('strelka_quiz_score', score);

        Swal.fire({
            title: 'Тест завершён!',
            text: 'Вы набрали баллов: ' + score + ' из 5',
            icon: score >= 4 ? 'success' : 'info',
            confirmButtonText: 'Отлично',
            confirmButtonColor: '#783F3B'
        });
    });
}