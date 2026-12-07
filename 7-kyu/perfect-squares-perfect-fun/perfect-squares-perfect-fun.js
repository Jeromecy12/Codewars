function squareIt(int) {
  // 1. Convert the number to a string so we can check its length and slice it
  const str = int.toString();
  const sqrtIn = Math.sqrt(str.length);
​
  if (Number.isInteger(sqrtIn)) {
    let result = [];
    // 2. Loop through the string in chunks of 'sqrtIn'
    for (let i = 0; i < str.length; i += sqrtIn) {
      result.push(str.slice(i, i + sqrtIn));
    }
    // 3. Join the chunks with a newline character (\n)
    return result.join('\n');
  } else {
    // 4. Strings must be wrapped in quotes
    return "Not a perfect square!";
  }
}
​
console.log(squareIt(2446));
/* Output:
*/
​