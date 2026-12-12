//break Statement
for (let i = 1; i < 5; i++) {
    if (i == 3) {
        console.log(i);
        break;
    }
}

//continue Statement - It will skip the value where if condition is getting staisfied
for (let i = 1; i < 5; i++) {
    if (i == 3) {
        continue;
    }
    console.log(i);
}