//Get totals  + Create + save local storage + clear + inputs + read +
// count + search + delete + delete all+ update + clean data

let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood='create';
let tmp;

//get toatal
function gettotal(){
    if(price.value !=''){
    let result= (+price.value +  +taxes.value +  +ads.value)
    -  +discount.value ;
    total.innerHTML =result;
    total.style.background = 'green';
    }else{
        total.innerHTML = '';
        total.style.background='#840e41';
    }
}

//Create product

//local storage
let datapro;

if(localStorage.product !=null){
    datapro=JSON.parse(localStorage.product)
}else{
    datapro=[];
}

//submit
submit.onclick=function(){
    let newpro={
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    }

    //count + clean data
    //newpro.count <100?

    if(title.value !=''){
          if(mood==='create'){
      if(newpro.count >1){
       for(let i=0; i < newpro.count; i++){
        datapro.push(newpro);
       }
      }else{
        datapro.push(newpro);
        }

    }else{
        datapro[tmp]=newpro;
        mood='create';
        submit.innerHTML='Create';
        count.style.display='block';
    }  
    }

    //save localstorage
    localStorage.setItem('product',JSON.stringify(datapro));
    console.log(newpro);
    clearData();
    showData()
}



//clear data
function clearData(){
title.value='';
price.value='';
taxes.value='';
ads.value='';
discount.value='';
total.innerHTML='';
count.value='';
category.value='';
}

//read
function showData(){
    let table='';
    for (let i=1; i<datapro.length; i++){
        table +=`    <tr>
                        <th>${i}</th>
                        <th>${datapro[i].title}</th>
                        <th>${datapro[i].price}</th>
                        <th>${datapro[i].taxes}</th>
                        <th>${datapro[i].ads}</th>
                        <th>${datapro[i].discount}</th>
                        <th>${datapro[i].total}</th>
                        <th>${datapro[i].category}</th>
                        <th><button onclick="updateData(${i})" id="updateData"> Update</button></th>
                        <th><button onclick="deleteData(${i})" id="delete"> Delete</button></th>   
                     </tr>`
    }
    document.getElementById('tbody').innerHTML=table;
    let btnDelete=document.getElementById('deleteAll');
    if(datapro.length>0){
        btnDelete.innerHTML=`
         <button onclick="deleteAll()">deleteAll (${datapro.length})</button>
         `
    }else{
         btnDelete.innerHTML='';
    }
} showData()

//delete
function deleteData(i){
  datapro.splice(i,1);
  localStorage.setItem('product',JSON.stringify(datapro));
  showData();
}

//delete all
function deleteAll(){
    localStorage.clear();
    datapro.splice(0);
    showData();
}

//update

function updateData(i){
title.value=datapro[i].title;
price.value=datapro[i].price;
taxes.value=datapro[i].taxes;
ads.value=datapro[i].ads;
discount.value=datapro[i].discount;

gettotal()
count.style.display='none';
category.value=datapro[i].category;
submit.innerHTML='update';
mood='update';
tmp=i;
scroll({
top:0,
behvior:'smooth',
})
}

//search
let searchMood='title';
function getSearchMood(id){
    let search=document.getElementById('search');
  if(id == 'searchtitle'){
    searchMood='title';
    search.placeholder='Search by Title';
  }  else{
    searchMood='category';
    search.placeholder='Search by Category';
    }
  search.focus();
  search.value='';
  showData();
}

//search data
function searchData(value){
    let table='';
    if(searchMood='title'){
      for(let i=0 ; i<datapro.length; i++){
         if(datapro[i].title.includes(value.toLowerCase())){
            table +=`    <tr>
            <th>${i}</th>
            <th>${datapro[i].title}</th>
            <th>${datapro[i].price}</th>
            <th>${datapro[i].taxes}</th>
            <th>${datapro[i].ads}</th>
            <th>${datapro[i].discount}</th>
            <th>${datapro[i].total}</th>
            <th>${datapro[i].category}</th>
            <th><button onclick="updateData(${i})" id="updateData"> Update</button></th>
            <th><button onclick="deleteData(${i})" id="delete"> Delete</button></th>   
         </tr>`
         } 
       }  

      } else{
        for(let i=0 ; i < datapro.length; i++){
            if(datapro[i].category.includes(value.toLowerCase())){
               table +=`    <tr>
               <th>${i}</th>
               <th>${datapro[i].title}</th>
               <th>${datapro[i].price}</th>
               <th>${datapro[i].taxes}</th>
               <th>${datapro[i].ads}</th>
               <th>${datapro[i].discount}</th>
               <th>${datapro[i].total}</th>
               <th>${datapro[i].category}</th>
               <th><button onclick="updateData(${i})" id="updateData"> Update</button></th>
               <th><button onclick="deleteData(${i})" id="delete"> Delete</button></th>   
            </tr>`
            } 
          }
        }
        document.getElementById('tbody').innerHTML=table;
  }

  //dark mood or light mood
let toggle = document.getElementById('toggleDark');
let body = document.querySelector('body');

toggle.addEventListener('click', function(){
    this.classList.toggle('bi-moon');
    if(this.classList.toggle('bi-brightness-high-fill')){
        body.style.background = 'white';
        body.style.color = 'black';
        body.style.transition = '2s';
    }else{
        body.style.background = 'black';
        body.style.color = 'white';
        body.style.transition = '2s';
    }
});