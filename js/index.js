//Exercice 1 : Pair ou Impair
/**function isEven(number) {
    let str = "";
    if(number%2 == 0){
        str = "Pair";
    }else{
        str = "Impair";
    }
    return str;
}
*/

/**Exercice 2 : Calculatrice simple
function calculate(n1, n2, operator) {
    switch(operator) {
        case '+':
            return n1 + n2;
        case '-':
            return n1 - n2;
        case '*':
            return n1 * n2;
        case '/':
            return n1 / n2;
        default:
            return "Opérateur non supporté";
    }
}
const result = calculate(10, 5, '+');
console.log(result);
*/

/**Exercice 3 : Inverser une chaîne de caractères
function reverseString(str){
    return str.split('').reverse().join('');
}
const reversed = reverseString("Hello, World!");
console.log(reversed);
*/

/**Exercice 4 : Trouver le maximum
function findMax(n1, n2, n3) {
    return Math.max(n1, n2, n3);
}
const max = findMax(12, 45, 8);
console.log(max);
*/

/**Exercice 5 : Compter les voyelles
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}
const vowelCount = countVowels("javascript");
console.log(vowelCount);
*/

/**Exercice 6 : Supprimer les doublons d'un tableau
const tab = [1, 2, 2, 3, 4, 4];
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
const uniqueTab = removeDuplicates(tab);
console.log(uniqueTab);
*/

/**Exercice 7 : Filtrer les nombres positifs d'un tableau
const tab = [1,2,3,4,5,6,7,8,9,10];
function positiveNumbers(arr) {
    return arr.filter(num => num > 0);
}
const positiveNums = positiveNumbers(tab);
console.log(positiveNums);
*/
/**Exercice 8 : Calculer la moyenne d'un tableau
const tab = [1,2,3,4,5,6,7,8,9,10];
function calculateAverage(arr) {
    const sum = arr.reduce((acc, num) => acc + num, 0);
    return sum / arr.length;
}
const average = calculateAverage(tab);
console.log(average);
*/