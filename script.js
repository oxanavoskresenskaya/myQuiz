const button = document.querySelector('#btn-one');

button.addEventListener('click', function(e) {
    e.preventDefault();
    let points = 0;
    if (document.querySelector('#answer-one').checked) {
        points++;
    }
    if (document.querySelector('#answer-two').checked) {
        points++;
    }
    if (document.querySelector('#answer-three').checked) {
        points++;
    }
    if (document.querySelector('#answer-four').checked) {
        points++;
    }
    if (document.querySelector('#answer-five').checked) {
        points++;
    }
    if (document.querySelector('#answer-six').checked) {
        points++;
    }
    Swal.fire({
        title: `Ваши очки: ${points}`,
        showClass: {
            popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
            popup: 'animate__animated animate__fadeOutUp'
        }
        })
})

const btnAnswer = document.querySelector('#btn-two');

btnAnswer.addEventListener('click', function(e) {
    e.preventDefault();
    const answerOne = document.querySelector('#right-answer-one')
    answerOne.classList.add('rightAnswer');
    const answerTwo = document.querySelector('#right-answer-two')
    answerTwo.classList.add('rightAnswer');
    const answerThree = document.querySelector('#right-answer-three')
    answerThree.classList.add('rightAnswer');
    const answerFour = document.querySelector('#right-answer-four')
    answerFour.classList.add('rightAnswer');
    const answerFive = document.querySelector('#right-answer-five')
    answerFive.classList.add('rightAnswer');
    const answerSix = document.querySelector('#right-answer-six')
    answerSix.classList.add('rightAnswer');
})