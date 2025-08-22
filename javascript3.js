function print(height) {
    if (height <= 0 || height % 2 == 0) {
     console.log("Height should be positive odd number.");
     return;
    }

    let mid = Math.floor(height / 2);
    for (let i = 0; i < height; i++) {
        if (i == mid) {
            console.log("*");
        } else {
            console.log("**");
               }
        }
    }
