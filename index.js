//git 1


const concatenateStrings = (str1, str2) => {

    let concatenated = str1 + str2;
    let result = concatenated.replace(/\s+/g, '');
    return result;
}

//2

const getStringLength = (str) => {
    return str.length;
}

//3


const getStringFromTemplate = (firstName, lastName) => {
    return `Hello, ${firstName} ${lastName}!`;
}
//4

const getChar = (str, index) => {
    return str[index - 1];
}
//5

const removeFirstOccurrences = (str, subStr) => {
    const index = str.indexOf(subStr);
    if (index === -1) {
        return str;
    }
    return str.slice(0, index) + str.slice(index + subStr.length);
}
//6

const getRectangleString = (width, height) => {
    let result = '';
    for (let i = 0; i < height; i++) {
        result += '*'.repeat(width) + '\n';
    }
    return result.trim();
}
console.log(getRectangleString(5, 3));

