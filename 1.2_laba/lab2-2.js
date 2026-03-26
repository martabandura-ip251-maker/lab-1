// IP 
function isIPAddress(ip) {
    let regex = /^(\d{1,3}\.){3}\d{1,3}$/;
    return regex.test(ip);
}

// rgba
function findRGBA(text) {
    let regex = /rgba\s*\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*(0|1|0?\.\d+)\s*\)/;
    let result = text.match(regex);
    if (result) {
        return result[0];
    } else {
        return null;
    }
}

// колір
function findHexColor(text) {
    let regex = /#([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})\b/;
    let result = text.match(regex);
    if (result) {
        return result[0];
    } else {
        return null;
    }
}

// теги
function findTags(text, tag) {
    let regex = new RegExp("<" + tag + "\\b[^>]*>", "g");
    let result = text.match(regex);
    return result;
}

// додатні числа
function findPosNum(text) {
    let regex = /\b\d+(\.\d+)?\b/g;
    let result = text.match(regex);
    return result;
}

// дати
function findDates(text) {
    let regex = /\b\d{4}-\d{2}-\d{2}\b/g;
    return text.match(regex);
}

// email
function findEmail(text) {
    let regex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
    return text.match(regex);
}