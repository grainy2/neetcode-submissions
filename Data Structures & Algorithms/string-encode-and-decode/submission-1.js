class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let encodedString = ""
        for (let str of strs){
            encodedString += str.length + "#" + str
        }
        return encodedString
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */

    decode(str) {
        const decodedStrsArr = []

        let i = 0

        while(i < str.length){
            
            let j = str.indexOf("#", i)
            let num = str.slice(i,j)
            let wordLength = Number(num)

            let wordStartIndex = j + 1
            let wordEndIndex = wordLength + wordStartIndex
            decodedStrsArr.push(str.slice(wordStartIndex,wordEndIndex))

            i = wordEndIndex
        }

        return decodedStrsArr
    }
}
