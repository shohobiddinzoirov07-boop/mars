const getUser = JSON.parse(localStorage.getItem("user"))

console.log(getUser);


const card = document.querySelector(".card");

card.innerHTML = `

<main>
    <section class="">
        <div class="container  max-w-[1390px] w-full px-[30px]">
    <div class="card justify-center items-center">
        <a href="" class="">
            <img src="./images/Student Profile.png" alt="" class="w-[188px] h-[234px]">
        </a>

         <a href="" class="">
            <img src="./images/Frame 35476.png" alt="" class="w-[188px] h-[234px]">
        </a>
    </div>
</div>

`
