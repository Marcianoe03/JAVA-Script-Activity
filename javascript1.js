function transNum(num) {
    let word = " ";

    function a(n) {
        switch (n) {
            case 1: return "One";
            case 2: return "Two";
            case 3: return "Three";
            case 4: return "Four";
            case 5: return "Five";
            case 6: return "Six";
            case 7: return "Seven";
            case 8: return "Eight";
            case 9: return "Nine";
            default: return "";
        }
    }

    function b(n) {
        switch (n) {
            case 10: return "Ten";
            case 11: return "Eleven";
            case 12: return "Twelve";
            case 13: return "Thirteen";
            case 14: return "Fourteen";
            case 15: return "Fifteen";
            case 16: return "Sixteen";
            case 17: return "Seventeen";
            case 18: return "Eighteen";
            case 19: return "Nineteen";
            default: return "";
        }
    }

    function c(n) {
        switch (n) {
            case 2: return "Twenty";
            case 3: return "Thirty";
            case 4: return "Forty";
            case 5: return "Fifty";
            case 6: return "Sixty";
            case 7: return "Seventy";
            case 8: return "Eighty";
            case 9: return "Ninety";
            default: return "";
        }
    }

    if (num < 10) {
        word = a(num);
    } else if (num < 20) {
        word = b(num);
    } else if (num < 100) {
        let d = Math.floor(num / 10);
 	let e = num % 10;
	word = b(d);
	if (e > 0) {
		word += " " + a(e);
	}
    } else if (num < 1000) {
	let d = Math.floor(num / 100);
        let r = num % 100;
	word = a(d) + " Hundred";
	if (e > 0) {
		word += " ";
	  if (e < 10) {
		word += a(r);
	 } else if (e < 20) {
		word += b(r);
	 } else {
	     	let d = Math.floor(num / 10);
        	let e = r % 100;
			word += c(d);
		if (e > 0) {
			word += " " + a(e);
}
}   
}
} else {
 word = "Out of range";
}
return word.trim();
}