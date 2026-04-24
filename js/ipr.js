// JavaScript Document
// Written By: LJ Robinson
// Date: 02/08/2023
// Ver: 1.0
//iprCalc() is main function call to initiate calculations
function iprCalc(){
	//initialize variables for calculations
	var dabCalc;
	var dabPercent;
	var dabWeight;
	var flowerCalc;
	var flowerPercent;
	var flowerWeight;
	var iprCalc;
	var iprPercent;
	var iprWeight;
	var nerdError;
	
	//value of the concentrate percent box
	dabPercent = document.getElementById("dabPercent").value;
	//value of the concentrate weight box
	dabWeight = document.getElementById("dabWeight").value;
	//value of the flower percent box
	flowerPercent = document.getElementById("flowerPercent").value;
	//value of the flower weight box
	flowerWeight = document.getElementById("flowerWeight").value;
	
	//convert strings to numbers
	
	
	
	//calculate concentrate mg's
	dabCalc = Number(dabPercent) * Number(dabWeight);
	
	//calculate flower mg's
	flowerCalc = Number(flowerPercent) * Number(flowerWeight);
	
	//calculate ipr mg's
	iprCalc = Number(dabCalc) + Number(flowerCalc);
	
	//calculate flower + concentrate weight
	iprWeight = Number(dabWeight) + Number(flowerWeight);
	
	//calculate ipr total percentage
	iprPercent = Number(iprCalc / iprWeight);
	
	//Output data in correct input box
	document.getElementById("iprPercent").value = iprPercent + "%";
	document.getElementById("iprWeight").value = iprWeight + "g's";
	
	//If bulkPrice is empty remove values from size boxes
		//document.getElementById("gramPrice").value = "";
	//Error message for Cheesedicks
	nerdError = "<br>Math only works with numbers, nerd.";
	if (isNaN(dabCalc) == true) {
		document.getElementById("myTest").innerHTML = nerdError;
	} else {
		document.getElementById("myTest").innerHTML = "<br>You gonna blaze?";
	}
	//DEBUG SENTENCE
	//document.getElementById("myTest").innerHTML = "You wrote: " + priceBulk + " based off a pound of " + poundType + "g.<br> Gram Price: " + priceGram + "<br>Rounding Status: " + roundType;
}