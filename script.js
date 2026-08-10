
// Dark Mode


const btn=document.getElementById("theme");


btn.onclick=()=>{


document.body.classList.toggle("dark");


};





// GitHub API


fetch(
"https://api.github.com/users/YOUR_USERNAME/repos"
)


.then(res=>res.json())


.then(data=>{


let box=document.getElementById("github");


data.slice(0,6).forEach(repo=>{


box.innerHTML+=`

<div class="repo glass">

<h3>
${repo.name}
</h3>


<p>
${repo.description || "No description"}
</p>


<a href="${repo.html_url}">
View Code
</a>


</div>


`


})


});





// Mobile Navbar


const menu=document.querySelector(".menu");

document.querySelector(".hamburger")
.onclick=()=>{


menu.style.display="block";


}

