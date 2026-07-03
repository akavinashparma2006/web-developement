const URl ="https://cat-fact.herokuapp.com/facts";

const factpara =document.querySelector("#fact");

const btn = document.querySelector("#btn")


let promise = fetch(URL);

console.log(promise);

const getFacts =async()=>{
    console.log("getting data......")
    let response = await fetch(URL);
    console.log(response);//JSON FORMATE

    let data = await response.json();
    console.log(data[0].text);
    factpara.innerText =data[0].text;
}

btn.addEventListener("click",getFacts);