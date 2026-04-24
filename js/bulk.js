// JavaScript Document
// Written By: LJ Robinson
// Date: 02/04/2023
// Ver: 1.0
//bulkCalc is main function call to initiate calculations
function bulkCalc(){
	//initialize variables for sizes
	var poundType;
	var priceBulk;
	var priceGram;
	var priceEighth;
	var priceQuarter;
	var priceHalf;
	var priceFull;
	var roundType;
	//value of the select box
	var poundType = document.getElementById("poundType").value;
	//value of the bulk price box
	var priceBulk = document.getElementById("bulkPrice").value;
	//value of the select box
	var roundType = document.getElementById("roundingStatus").value;
	//set rounding on or off
	if (roundType == "true") {
		var priceGram = priceBulk / poundType;
		var priceEighth = priceGram * 3.5;
		var priceQuarter = priceGram * 7;
		var priceHalf = priceGram * 14;
		var priceFull = priceGram * 28;
		var priceGram = priceGram.toFixed(2);
		var priceEighth = priceEighth.toFixed(2);
		var priceQuarter = priceQuarter.toFixed(2);
		var priceHalf = priceHalf.toFixed(2);
		var priceFull = priceFull.toFixed(2);
	} else {
		var priceGram = priceBulk / poundType;
		var priceEighth = priceGram * 3.5;
		var priceQuarter = priceGram * 7;
		var priceHalf = priceGram * 14;
		var priceFull = priceGram * 28;
	}
	//Output Prices in correct input box
	document.getElementById("gramPrice").value = priceGram;
	document.getElementById("eighthPrice").value = priceEighth;
	document.getElementById("quarterPrice").value = priceQuarter;
	document.getElementById("halfPrice").value = priceHalf;
	document.getElementById("fullPrice").value = priceFull;
	//If bulkPrice is empty remove values from size boxes
		//document.getElementById("gramPrice").value = "";
	//Error message for Cheesedicks
	var nerdError = "<br>Math only works with numbers, nerd.";
	if (isNaN(priceGram) == true) {
		document.getElementById("myTest").innerHTML = nerdError;
	} else {
		document.getElementById("myTest").innerHTML = "<br>You gonna scoop?";
	}
	//DEBUG SENTENCE
	//document.getElementById("myTest").innerHTML = "You wrote: " + priceBulk + " based off a pound of " + poundType + "g.<br> Gram Price: " + priceGram + "<br>Rounding Status: " + roundType;
}