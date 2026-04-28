// Write your JavaScript code here!
   var planets = [ 
        ['Pluto', 0.06], 
        ['Neptune', 1.148], 
        ['Uranus', 0.917], 
        ['Saturn', 1.139], 
        ['Jupiter', 2.640], 
        ['Mars', 0.3895], 
        ['Moon', 0.1655], 
        ['Earth', 1], 
        ['Venus', 0.9032], 
        ['Mercury', 0.377], 
        ['Sun', 27.9] 
    ];


    function addElement(){
        const select = document.getElementById("planets")
        const defaultOption = document.createElement("option");
        defaultOption.textContent = "-- Select a Planet --";
        defaultOption.disabled = true;
        defaultOption.selected = true;
        select.appendChild(defaultOption);
        planets.reverse().forEach((planet) => {
            const name = planet[0];
            const newOption = document.createElement("option");
            newOption.textContent = name;
            newOption.value = name;
            select.appendChild(newOption)
        });
    }
    addElement();

    function calculateWeight(weight, planetName) { 
        const foundPlanet = planets.find(planet => planet[0] === planetName)
        if (!foundPlanet) return null;
        const adWeight = weight * foundPlanet[1]
        return adWeight.toFixed(2)
    }

   
    function handleClickEvent(e) { 
        const userWeight = document.getElementById("user-weight").value;
        const planetName = document.getElementById("planets").value;
        const calcWeight = calculateWeight(userWeight, planetName);
        if (calcWeight === null || userWeight === "") {
            alert("Please select a planet and enter a weight first!");
            return;
            }
        const output = document.getElementById("output");
        output.innerHTML = `If you were on <span class="planet-highlight">${planetName}</span>, you would weigh <span class="weight-highlight">${calcWeight}</span>lbs!`;
    } 

    document.getElementById("calculate-button").onclick = handleClickEvent;
        // 8. Make it look nice by attaching  a style.css file to your index.html and writing some basic styling, 
        // feel free to add classes and id's to the HTML elements as you need, 
        // import.a google font and use it for some or all of the text on your page. 

        // Bonus Challenges 
        // 8. Reverse the drop down order so that the sun is first.