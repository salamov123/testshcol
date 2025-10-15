// Задание 1
// const existingUserLogin = 'the_best_user';
// const existingUserPassword = '12345678';
// const userLogin = prompt('Введите логин').trim();
// const userPassword = prompt('Введите пароль').trim();
// if (existingUserLogin === userLogin && existingUserPassword === userPassword) {
//     alert(`Добро пожаловать!${userLogin}!`);
// }
// else {
//     alert('Логин и (или) Пароль введены неверно!');
// }

//Задание 2
let correctAnswers = 0;
let incorrectAnswers = 0;

const qestion = prompt('Сколько будет 2 + 2?');
const answer = 4;
if (Number (qestion) === answer) {
    alert('Ответ верный!');
    correctAnswers++;
}
else {
    alert('Ответ неверный!');
    incorrectAnswers++;
}
const question1 = prompt('Сколько будет 2 * 2?');
const answer1 = 4;
if (Number (question1) === answer1) {
    alert('Ответ верный!');
    correctAnswers++; 
}
else {
    alert('Ответ неверный!');
    incorrectAnswers++;
}
const question2 = prompt('У Пети было 5 яблок. 3 из них он съел, 1 отдал другу. Сколько яблок у Пети осталось?');
const answer2 = 1;
if (Number (question2) === answer2) {
    alert('Ответ верный!');
    correctAnswers++; 
}
else {
    alert('Ответ неверный!');
     incorrectAnswers++; 
}
const question3 = prompt('У Маши было 10 конфет. 2 она съела, 1 отдала другу. После мама дала Маше еще 5 конфет. Сколько в итоге конфет осталось у Маши?');
const answer3 = 12;
if (Number (question3) === answer3) {
    alert('Ответ верный!');
    correctAnswers++;
}
else {
    alert('Ответ неверный!');
    incorrectAnswers++;
}
const question4 = prompt('Сколько будет 2 + 2 * 2?');
const answer4 = 6;
if (Number (question4) === answer4) {
    alert('Ответ верный!');
    correctAnswers++;
}
else {
    alert('Ответ неверный!');
    incorrectAnswers++;
}
alert (` Правильные ответы: ${correctAnswers}, Неправильные ответы: ${incorrectAnswers}`);  
//Задание 3
