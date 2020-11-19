//Att Göra Lista:
//Hämta JSON-data från AoC
    //Verifikation med Session-cookies
    //Uppdateringsintervall
//Sortera JSON efter högst local_score -Done
//Visa i HTML-table (position, namn, poäng/stars)
//Göra det generellt så att desto fler som joinar desto längre blir listan, till en gräns

const aocApiUrl = "sampleData.json" //"https://adventofcode.com/2019/leaderboard/private/view/717020.json"
document.cookie = "session=53616c7465645f5fd2873702aeb5fea7cb15c4f5cf6870dfe6bda993e86fda6513b2126387fcf256641e47cb994cd0ad"

async function getData() {
    //No 'Access-Control-Allow-Origin' header is present on the requested resource.
    const response = await fetch(aocApiUrl, {
        method: "GET",
        credentials: "same-origin"
    });
    const data = await response.json();
    console.log("Fetching Data")

    var members = data.members
    memberArray = sortByScore(members)
    generateTable(document.querySelector("tbody"), memberArray);
}

//Badly written function, does its job but not efficient
function sortByScore(members) {
    var memberArray = [];

    while (Object.keys(members).length > 0) {
        var mostStars = 0
        var mostStarsId = []

        for (var id in members) {
            if (members[id].stars > mostStars) {
                mostStarsId = []
                mostStars = members[id].stars
                mostStarsId.push(id)
            } 
            else if (members[id].stars == mostStars) {
                mostStarsId.push(id)
            }
        }
        if (mostStarsId.length > 1) {
            var highestScore = 0
            var highestScoreId = ""
            
            for (var ids in mostStarsId) {
                if (members[mostStarsId[ids]].local_score > highestScore) {
                    highestScore = members[mostStarsId[ids]].local_score
                    highestScoreId = mostStarsId[ids]
                }
            }
            mostStarsId = []
            mostStarsId.push(highestScoreId)
        }
        memberArray.push(members[mostStarsId[0]])
        delete members[mostStarsId[0]]
    }
    return memberArray
}

function generateTable(table, data) {
    table.innerHTML = ""
    n = 0
    for (let element of data) {
        n ++;
        if (n >= 21) {
            break
        }
        let row = table.insertRow();
        let cell = row.insertCell();

        let text = document.createTextNode(n);
        cell.appendChild(text);

        cell = row.insertCell();
        text = document.createTextNode(element.name);
        cell.appendChild(text);

        cell = row.insertCell();
        text = document.createTextNode(element.stars + "★");
        cell.appendChild(text);
        
        cell = row.insertCell();
        text = document.createTextNode("(" + element.local_score + ")");
        cell.appendChild(text);
    }
}

getData()
setInterval(getData, 900000) 