class CipherTools {
    constructor() {
        this.wordList = [];
    }
    async getWords() {
        let wordListURL = "https://raw.githubusercontent.com/dwyl/english-words/refs/heads/master/words.txt";
        let words = await fetch(wordListURL);
        if (words.ok) {
            this.wordList = (await words.text()).split("\n");
        }
        for (let i = 0; i < this.wordList.length; i++) {
            this.wordList[i] = this.wordList[i].toLowerCase();
        }
    }
    factorial(n) {
        let result = 1;
        let i = 1;
        while (i++ <= n) {
            result *= i;
        }
        return result / (n + 1);
    }
    getAnagrams(letters) {
        let anagrams = [];
        if (letters.length <= 1) {
            return [letters];
        }
        for (let i = 0; i < letters.length; i++) {
            let removed = letters.slice(0, i) + letters.slice(i + 1);
            let innerAnagrams = this.getAnagrams(removed);
            console.log(letters[i] + removed);
            innerAnagrams.forEach(anagram => {
                anagrams.push(letters[i] + anagram);
            })
        }
        return anagrams;
    }
    async solveAnagram(letters) {
        let anagrams = this.getAnagrams(letters.toLowerCase());
        let words = [];
        if (this.wordList.includes(letters.toLowerCase())) {
            words.push(letters.toLowerCase());
        }
        anagrams.forEach((anagram) => {
            if (this.wordList.includes(anagram.toLowerCase()) && !words.includes(anagram.toLowerCase())) {
                words.push(anagram.toLowerCase());
            }
        });
        return words;
    }
}