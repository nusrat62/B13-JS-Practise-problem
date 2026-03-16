let btn = document.querySelector('#btn');

// btn.addEventListener("click",function(){
//     btn.textContent = "get started";
//     console.log('btn');
// })


btn.addEventListener("click", async()=>{
    let url_response = await fetch("https://picsum.photos/v2/list?page=2&limit=100");
    let data =await url_response.json();
    console.log(data);
    let show = document.querySelector('#show');
    data.forEach((item) => {
        let div =document.createElement('div');
        let h1 = document.createElement('h1');
        let img = document.createElement('img');
        h1.textContent = item.author;
        img.src = item.download_url;
        div.appendChild(h1);
        div.appendChild(img);
        show.appendChild(div);
        div.className=" m-4 flex flex-col item-center p-4 justify-center"
        img.className = "rounded-2xl"
        h1.className=" font-bold"
    });
});






















