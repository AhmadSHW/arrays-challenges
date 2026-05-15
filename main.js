function alwayshungry(arr){
	let foodfound = false;
	for(var i = 0; i < arr.length; i++)
		if(arr[i] === "food"){
			foodfound = true;
			console.log("yummy");
		}
	if(!foodfound){
		console.log("I'm hungry");
	}
}

alwayshungry([3.14, "food", "pie", true, "food"]);
alwayshungry([4, 1, 5, 7, 2]);


function highpass(arr, cutoff) {
	let filteredArr = [];
	for(var i = 0; i < arr.length; i++)
		if(arr[i] > cutoff)
			filteredArr.push(arr[i]);
	return filteredArr;
}
var result = highpass([6, 8, 3, 10, -2, 5, 9], 5);
console.log(result);

function betterThanAverage(arr) {
	let sum = 0;
	for(var i = 0; i < arr.length; i++)
		sum += arr[i];
	let avg = sum / arr.length;
	let count = 0;
	for(var i = 0; i < arr.length; i++)
		if(arr[i] > avg)
			count++;
	return count;
}
var result = betterThanAverage([6, 8, 3, 10, -2, 5, 9]);
console.log(result);

function reverse(arr) {
	let reversedArr = [];
	for(var i = arr.length - 1; i >= 0; i--)
		reversedArr.push(arr[i]);
	return reversedArr;
}
var result = reverse(["a", "b", "c", "d", "e"]);
console.log(result);

function fibonacciArray(n) {
	let fibArr = [0, 1];
	for(var i = 2; i < n; i++)
		fibArr.push(fibArr[i - 2] + fibArr[i - 1]);
	return fibArr;
}
var result = fibonacciArray(10);
console.log(result);
