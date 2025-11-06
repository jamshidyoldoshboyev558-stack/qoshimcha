// 1chi masala
function getFirstValue(arr) {
    return arr[0];
	
}
console.log(getFirstValue([1, 2, 3])); // 1
// 2chi masala
function makePair(num1, num2) {
    return [num1, num2];
}
console.log(makePair(3, 4)); // [3, 4]
//3chi masala
function drop(arr, val = 1) {
    return arr.slice(val);
}

console.log(drop([1, 2, 3])); // [2, 3]
console.log(drop([1, 2, 3], 2)); // [3]
//4chi masala
function getVoteCount(votes) {
	return votes[0] - votes[1]
}
console.log(getVoteCount([3, 2]))

//5chi masala
function reverse(arr) {
	return arr.reverse();
}
console.log(reverse([1, 2, 3])); // [3, 2, 1]



//6chi masala
function incrementItems(arr) {
	for (let i = 0; i < arr.length; i++)
		arr[i] === arr[i] + 1
	return arr
}
console.log(incrementItems([1, 2, 3]))
//7chi masala
const arr = [1, 2, 3, 4, 5, 6]
const letters = [A, B, C, D, E, F]=arr
console.log(A)
console.log(B);
console.log(C);
console.log(D);
console.log(E);
console.log(F);
//8chi masala
function getLastItem(arr) {
	return arr[arr.length - 1];

}
console.log(getFirstValue([11, 33, 44]));

//9 chi maSala
function arrayToString(arr) {
	return arr.join("");

}

console.log(arrayToString(["1", "2", "3", "A", "B", "C"]));
//10chi masala
function concat(arr1, arr2) {
	return arr1.concat(arr2);

}
console.log(concat([1, 2, 3], [4, 5, 6]));
//11chi masala
function findIndex(arr, str) {
	return arr.indexOf(str);
}
console.log(findIndex(["A", "B", "C"], "B")); 
//12chi masala
function valueAt(arr, i) {
	return arr[i];
}
console.log(valueAt([1, 2, 3], 1)); 
//13chi masala
function search(arr, item) {
	return arr.indexOf(item) !== -1;
}
console.log(search([1, 2, 3], 2)); 
//14chi masala    
function sumArray(arr) {
	let sum = 0;
	for (let i = 0; i < arr.length; i++) {
		sum += arr[i];
	}
	return sum;
}

console.log(sumArray([1, 2, 3]));
//16 chi masala

function findElementIndex(arr, element) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === element) {
            return i;
        }
    }
    return -1;
} 

console.log(findElementIndex([1, 2, 3, 4, 5], 3));
//17 chi masala
function checkNumber(arr, num) {
    return arr.includes(num);
}

console.log(checkNumber([1, 2, 3, 4, 5], 3));
//18 chi masala

function fiftyThirtyTwenty(income) {
    const needs = income * 0.5;
    const wants = income * 0.3;
    const savings = income * 0.2;
    return {
        needs,
        wants,
        savings
    };


}

console.log(fiftyThirtyTwenty(100000));
//19 chi masala



function hasSameBread(arr1, arr2) {
    return arr1[0] === arr2[0] && arr1[arr1.length - 1] === arr2[arr2.length - 1];
}

console.log(hasSameBread([1, 2, 3], [3, 2, 1]));
//20 chi masala

function parseArray(arr) {
    return arr.map(item => item.toString());
}

console.log(parseArray([1, 2, 3]));