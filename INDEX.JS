document.getElementById("addTask").addEventListener("click", function () {

    let task = document.getElementById("taskInput").value;

    if(task.trim() === ""){
        return;
    }

    let li = document.createElement("li");

    li.textContent = task;

    li.addEventListener("click", function(){

        li.classList.toggle("done");

    });

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";

});