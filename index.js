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

const removeFirstOccurrences = (str, value)=>{
    const index = str.indexOf(value);
    if (index === -1) {
        return str;
    }
    if (index === 0) {
        return str.slice(value.length).trimStart();
    }
    if (index + value.length === str.length) {
        return str.slice(0, index).trimEnd();
    }
    let start = index;
    let end = index + value.length;
    const before = str[start - 1];
    const after = str[end];
    if (before === ' ' && after === ' ') {
        return str.slice(0, start) + str.slice(end + 1);
    }
    return str.slice(0, start) + str.slice(end);
}
//6

const getRectangleString = (width, heigth) => {
    const topBottom = '*'.repeat(width) + '\n';
    const middle = width > 1 ? 
        ('*' + ' '.repeat(width - 2) + '*\n').repeat(heigth - 2) : 
        ('*\n').repeat(heigth - 2);
    
    return heigth === 1 ? 
        topBottom.trimEnd() : 
        (topBottom + middle + topBottom).trimEnd();
}
