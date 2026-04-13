 // Q1 Reverse
let num1 = 1234, rev = 0, temp = num1;
while (temp > 0) {
    let d = temp % 10;
    rev = rev * 10 + d;
    temp = Math.floor(temp / 10);
}
document.getElementById("q1-value").innerText = "Number: " + num1;
document.getElementById("q1-answer").innerText = "Reverse: " + rev;

/// Q2 Palindrome
let num2 = 121, r = 0, t = num2;
while (t > 0) {
    let d = t % 10;
    r = r * 10 + d;
    t = Math.floor(t / 10);
}
document.getElementById("q2-value").innerText = "Number: " + num2;
document.getElementById("q2-answer").innerText = (num2 === r) ? "Palindrome" : "Not Palindrome";
/// Q3 Fibonacci
let n = 5, a = 0, b = 1, fib = "";
for (let i = 0; i < n; i++) {
    fib += a + " ";
    let next = a + b;
    a = b;
    b = next;
}
document.getElementById("q3-answer").innerText = fib;

//// Q4 Factorial
let fnum = 5, fact = 1;
document.getElementById("q4-value").innerText = "value: " + fnum;
for (let i = 1; i <= fnum; i++) fact *= i;
document.getElementById("q4-answer").innerText = fact;

//// Q5 Prime
let p = 7, prime = true;
document.getElementById("q5-value").innerText = "value: " + p;
for (let i = 2; i <= Math.sqrt(p); i++) {
    if (p % i === 0) prime = false;
}
document.getElementById("q5-answer").innerText = prime ? "Prime" : "Not Prime";

//// Q6 Count Digits
let cd = 12345, count = 0;
document.getElementById("q6-value").innerText = "value: " + cd;
while (cd > 0) {
    count++;
    cd = Math.floor(cd / 10);
}
document.getElementById("q6-answer").innerText = count;

//// Q7 Sum of Digits
let sd = 123, sum = 0;
document.getElementById("q7-value").innerText = "value: " + sd;
while (sd > 0) {
    sum += sd % 10;
    sd = Math.floor(sd / 10);
}
document.getElementById("q7-answer").innerText = sum;

//// Q8 Armstrong
let arm = 153, s = 0, temp2 = arm;
document.getElementById("q8-value").innerText = "value: " + arm;
while (temp2 > 0) {
    let d = temp2 % 10;
    s += d * d * d;
    temp2 = Math.floor(temp2 / 10);
}
document.getElementById("q8-answer").innerText = (s === arm) ? "Armstrong" : "Not Armstrong";

//// Q9 Power
let base = 2, pow = 3, res = 1;
document.getElementById("q9-value").innerText = "value: " + base;
for (let i = 1; i <= pow; i++) res *= base;
document.getElementById("q9-answer").innerText = res;

//// Q10 Pattern
let pattern = "";

for (let i = 1; i <= 5; i++) {
    for (let j = 1; j <= i; j++) {
        pattern += j;
    }
    pattern += "\n";
}
document.getElementById("q10-answer").innerText = pattern;
