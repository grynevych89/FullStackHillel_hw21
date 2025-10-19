/*
 ! Завдання: Розробка Вищої Функції для Модифікації Поведінки Іншої Функції

 Створіть вищу функцію (higher-order function) modifyFunction, яка приймає як аргументи функцію originalFunction та число multiplier.

 Функція originalFunction приймає один числовий аргумент.

 modifyFunction повинна повертати нову функцію, яка при виклику з будь-яким числовим аргументом викликає originalFunction з цим аргументом і множить результат на multiplier.

 Наприклад, якщо originalFunction повертає вхідний аргумент, помножений на 2, і multiplier дорівнює 3, то повернута функція повинна повертати вхідний аргумент, помножений на 6.
*/

// function originalFunction(num) {
//   return num * num; // Повертає квадрат числа (num * num або num²)
// }

export const originalFunction = num => num * num;

// function modifyFunction(originalFunc, multiplier) {
//   return function(num) {
//     return originalFunc(num) * multiplier;
//   };
// }

export const modifyFunction = (originalFunc, multiplier) => num => originalFunc(num) * multiplier;


// Приклад використання
const modifiedFunc = modifyFunction(originalFunction, 3);
console.log('Original function output for 4:', originalFunction(4)); // 16 (4 * 4)
console.log('Modified function output for 4:', modifiedFunc(4)); // 48 (16 * 3)

// Додаткові приклади
console.log('Original function output for 5:', originalFunction(5)); // 25 (5 * 5)
console.log('Modified function output for 5:', modifiedFunc(5)); // 75 (25 * 3)

// Можна створювати різні модифікації
const doubledFunc = modifyFunction(originalFunction, 2);
console.log('Doubled function output for 4:', doubledFunc(4)); // 32 (16 * 2)

const tripledFunc = modifyFunction(originalFunction, 3);
console.log('Tripled function output for 4:', tripledFunc(4)); // 48 (16 * 3)

const multipliedByTen = modifyFunction(originalFunction, 10);
console.log('Multiplied by 10 for 3:', multipliedByTen(3)); // 90 (9 * 10)

/*
 У цьому коді ми створюємо модифіковану версію originalFunction за допомогою modifyFunction з множником 3.
 Потім ми виводимо результати для обох функцій, коли вони викликаються з аргументом 4.

 originalFunction(4) повинно повернути 16 (4 * 4), а modifiedFunc(4) повинно повернути 48, оскільки 16 (результат originalFunction) множиться на 3 (множник у modifyFunction).
*/

// export { originalFunction, modifyFunction }
