const checkPalindrome = () => {
    const word = wordInput.value;
    const lowerCasePalindrome = word.toLowerCase();
    const palindrome = lowerCasePalindrome.split("").reverse().join("");

    if (!palindrome) {
        confirmPalindrome.innerHTML = "Enter a word"
    } else if (palindrome === lowerCasePalindrome) {
        confirmPalindrome.innerHTML = "This is a palindrome!"
    } else {
        confirmPalindrome.innerHTML = "This is not a palindrome."
    }   
}