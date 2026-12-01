const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function input(savol) {
    return new Promise(resolve => {
        rl.question(savol, resolve);
    });
}

async function main() {

    // Boolean 1
    let A = Number(await input("A sonini kiriting: "));
    console.log("Boolean1:", A > 0);


    // Boolean 2
    A = Number(await input("A sonini kiriting: "));
    console.log("Boolean2:", A % 2 !== 0);


    // Boolean 3
    A = Number(await input("A sonini kiriting: "));
    let B = Number(await input("B sonini kiriting: "));
    console.log("Boolean3:", A > 2 && B <= 3);


    // Boolean 4
    A = Number(await input("A sonini kiriting: "));
    B = Number(await input("B sonini kiriting: "));
    let C = Number(await input("C sonini kiriting: "));
    console.log("Boolean4:", A <= B && B <= C);


    // Boolean 5
    A = Number(await input("A sonini kiriting: "));
    B = Number(await input("B sonini kiriting: "));
    console.log("Boolean5:", A % 2 === B % 2);


    // Boolean 6
    A = Number(await input("A sonini kiriting: "));
    B = Number(await input("B sonini kiriting: "));
    C = Number(await input("C sonini kiriting: "));
    console.log("Boolean6:", A > 0  B > 0  C > 0);


    // Boolean 7
    A = Number(await input("Uch xonali son kiriting: "));

    let yuzlik = Math.floor(A / 100);
    let onlik = Math.floor(A / 10) % 10;
    let birlik = A % 10;

    console.log("Boolean7:",
        A >= 100 && A <= 999 &&
        yuzlik === onlik &&
        onlik === birlik
    );


    // Boolean 8
    A = Number(await input("A sonini kiriting: "));
    B = Number(await input("B sonini kiriting: "));
    C = Number(await input("C sonini kiriting: "));

    console.log("Boolean8:",
        A === B  A === C  B === C
    );


    // Boolean 9
    let x1 = Number(await input("x1 koordinatasini kiriting: "));
    let y1 = Number(await input("y1 koordinatasini kiriting: "));
    let x2 = Number(await input("x2 koordinatasini kiriting: "));
    let y2 = Number(await input("y2 koordinatasini kiriting: "));

    console.log("Boolean9:",
        x1 === x2 ||
        y1 === y2 ||
        Math.abs(x1 - x2) === Math.abs(y1 - y2)
    );

    rl.close();
}

main();