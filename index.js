// 1. Даний рядок тексту. Вивести його задом наперед

function reverseText(text) {
    return text.split('').reverse().join('')
}

// 2. Написати функцію, яка приймає число з дрібною частиною і повертає тільки цілу частину

function getNum(num) {
    return parseInt(num);
}

// 3. Прийняти від користувача (за допомогою prompt) його ім’я і вивести його у модальне вікно великими літерами (‘alex’ -> ‘ALEX’)
    const userName = prompt('What is your name?');
    function upperName(userName) {
        alert(userName.toUpperCase())
    }
    upperName(userName);

// 4. Написати функцію, яка приймає рядок тексту з датою у форматі “2021-22-09” і повертає її у вигляді “22.09.2021”

function formatDate(dateStr) {
    return dateStr.split('-').reverse().join('.');
}

// 5. Написати функцію, яка приймає два рядки, написані у різному регістрі та порівнює їх незалежно від регістру.
// isEqual('pApA', 'papa')  //true
// isEqual('qwerty', 'QWErty')  //true
// isEqual('aaa', 'EEE') //false 

function isEqual(str1, str2) {
    return str1.toUpperCase() === str2.toUpperCase();
}
isEqual('pApA', 'papa')  //true
isEqual('qwerty', 'QWErty')  //true
isEqual('aaa', 'EEE') //false 

// 6. Написати функцію, яка викидає помилку під час роботи і перевірити роботу функції, викликавши її у блоці try-catch