
const countVowels = (str) => {
    const vowels = ["a", "e", "i", "o", "u"];
    let count = 0;      // This variable stores the total number of vowels found
    for(const char of str.toLowerCase()){
        if (vowels.includes(char)){           // Check if the current letter is a vowel
            count++;                           // If it is a vowel, increase the count by 1
        }
    }
    return count;                               // Return the final number of vowels
}
//console.log(countVowels("Watermelon"));
module.exports = countVowels;


/*
=========================   Refactor code  =================================
function countVowels(str) {
    const vowels = "aeiou";                // Store all vowels in a constant for easy reuse

    return [...str].filter(letter => vowels.includes(letter)).length;
}                 // Step 1: Convert string into array of letters
                  // Step 2: Keep only vowels using filter()
                  // Step 3: Return the number of vowels found

module.exports = countVowels;
============================================================================
*/