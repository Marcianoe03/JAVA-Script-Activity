let colors = ["Blue ", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow "]; 
let o = ["th","st","nd","rd"];

for (let i = 0; i < colors.length; i++) {
     let pos = i + 1;
     let suffix;

	if (pos % 10 === 1 && pos % 100 !== 11) {
		suffix = o[1];
        } else if (pos % 10 === 2 && pos % 100 !== 12) {
		suffix = o[2];
	} else if (pos % 10 === 3 && pos % 100 !== 13) {
		suffix = o[3];
	} else {
		suffix = o[0];
	}
		console.log(pos + suffix + " choice is " + colors[i] + ".");
}
