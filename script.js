const button = document.querySelector('#btn');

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