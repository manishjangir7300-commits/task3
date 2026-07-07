function checkAnswer(ans){

if(ans=="a"){

document.getElementById("result").innerHTML="✅ Correct Answer";

document.getElementById("result").style.color="green";

}
else{

document.getElementById("result").innerHTML="❌ Wrong Answer";

document.getElementById("result").style.color="red";

}

}

function getJoke(){

fetch("https://official-joke-api.appspot.com/random_joke")

.then(response=>response.json())

.then(data=>{

document.getElementById("joke").innerHTML=data.setup+"<br><br>"+data.punchline;

})

.catch(()=>{

document.getElementById("joke").innerHTML="Failed to load joke.";

});

}