
document.getElementById("btn").addEventListener("click", function () {

    const container = document.getElementById("container");

    const API = "https://dattebayo-api.onrender.com/characters"
    var sok = document.getElementById("sok");
    var value = sok.value.toLowerCase();

    const append = document.getElementById("append")
    append.innerHTML = "";

    const characterDiv = document.createElement("div");
    
    // alert("pedo") 


   fetch(API)
   .then(response => response.json())
   .then(data => {
    console.log(data.characters);
    let myData = data.characters

    myData.forEach(element => {
        let myName = element.name.toLowerCase()

        if (myName == value) {

        const name = document.createElement("p");
        name.innerText = element.name;
        characterDiv.appendChild(name);

        const birthdate = document.createElement("p");
        birthdate.innerText = element.personal.birthdate;
        characterDiv.appendChild(birthdate);

        if (element.uniqueTraits == undefined) {
            const noUniqueTraits = document.createElement("p");
            noUniqueTraits.innerText = "No unique traits";
            characterDiv.appendChild(noUniqueTraits);
            
        } else {
            const uniqueTraits = document.createElement("p");
            uniqueTraits.innerText = element.uniqueTraits;
            characterDiv.appendChild(uniqueTraits);
        }

        var randomImgVal = element.images.length;
        const random = Math.floor(Math.random() * randomImgVal);
        console.log(random);

        const image = document.createElement("img");
        image.src = element.images[random];
        characterDiv.appendChild(image);
        
        
        }

        append.appendChild(characterDiv);
        
    });
    
    
    })
});