function toCase(text) {
  // write your code here

 if(text = ""){
	return "-"
 }
 
 var a = `${text.toLowerCase()} - ${text.toUpperCase()}`
 return a ;
}

// DO not change the code below

// const text = prompt("Enter text:");
alert(toCase(text));
