// const inputBox =  document.getElementById("input-box");
// const listContainer = Document.getElementById("list-container");
// function addTask(){
//     if (inputBox.value === ""){
//         alert("you must write your task!");
//     } 
//    else{
//     let li = document.createElement("li");
//     li.innerHTML = inputBox.value;
//     listContainer.appendChild(li);
//     let span = document.createElement("span");

//    }

//    inputBox.value="";
   
// }

const inputBox =  document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
function addTask(){
    if(inputBox.value===""){
        alert("you must type here your task!");
    }
    else{
      let li = document.createElement("li");
      li.textContent = inputBox.value;
      
    //   let span = document.createElement("span");
    //   span.innerHTML ="\u00d7";
    //   li.appendChild(span);

      listContainer.appendChild(li);

      inputBox.value="";
    }
   
}