let title=document.getElementById('title');
let price=document.getElementById('price');
let taxes=document.getElementById('taxes');
let ads=document.getElementById('ads');
let discount=document.getElementById('discount');
let total=document.getElementById('total');
let count=document.getElementById('count');
let category=document.getElementById('category');
let submit=document.getElementById('submit');
let mood='create';
let tmp;
function gettotal() {
  if( price.value !='') {
   let result=(+price.value + +taxes.value + +ads.value  )- +discount.value;
 total.innerHTML=result;
 total.style.background='#040' ;
}else{
   total.style.background= '#a00d02'; 
   total.innerHTML='';
}
}

//create product
let datapro;
if(localStorage.product != null){
  datapro=JSON.parse(localStorage.product)
} else{
  datapro=[];
}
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
  if(title.value !='' ){
  if(mood === 'create'){

  if(newpro.count>1){
    for(let i=0;i<newpro.count;i++){
         datapro.push(newpro);
    }
  }else{
     datapro.push(newpro);
  }
}else{
  datapro[tmp]=newpro;
  mood='create';
  submit.innerHTML="create";
  count.style.display="block";
}
clearin();
}
  localStorage.setItem('product',JSON.stringify(datapro))
  show();
}

//CLEAR INPUTS
function clearin(){

    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    category.value='';

}

//READ
function show(){
  gettotal() ;
  let table='';
  for(let i=0; i< datapro.length;i++){
     table+=`
       <tr>
           <td>${i}</td>
           <td>${datapro[i].title}</td>
           <td>${datapro[i].price}</td>
           <td>${datapro[i].taxes}</td>
           <td>${datapro[i].ads}</td>
           <td>${datapro[i].discount}</td>
           <td>${datapro[i].total}</td>
           <td>${datapro[i].category}</td>
           <td><button onclick="update(${i})">update</button></td>
           <td><button onclick="deletedata(${i})">delete</button></td>
          
         </tr>
     `
  }
  document.getElementById('tbody').innerHTML=table;
  let btnd=document.getElementById('deleteall')
  if(datapro.length>0){
         btnd.innerHTML=`
          <button onclick="deleteall()" id="deleteall">delete All</button>
         `
  }else{
    btnd.innerHTML='';
  }
}
show();
// delete 
function deletedata(i){
  datapro.splice(i,1);//dalete from arry one elemnt at i
  localStorage.product=JSON.stringify(datapro);
  show();
}
//delete all 
function deleteall(){
  localStorage.clear();
  datapro.splice(0);
  show();
}
function update(i){
   mood="update";
  title.value=datapro[i].title;
  price.value=datapro[i].price;
  ads.value=datapro[i].ads;
  discount.value=datapro[i].discount;
  taxes.value=datapro[i].taxes;
  gettotal();
  count.style.display="none";
  category.value=datapro[i].category;
  submit.innerHTML="Update";
 
  tmp=i;
   scroll({
    top:0 ,
    behavior:'smooth',
  })
}
//Search
let searchm='title';
function getsrchm(id){
  let search=document.getElementById('search');
         if(id=='srcht'){
            searchm='title';
            
         }else{
            searchm='category';
          
         }
          search.Placeholder='search by '+ searchm;
         search.focus();
        
}

function searchfun(value){
  let table='';
    if(searchm=='title'){
       for(let i=0;i<datapro.length;i++){
            if(datapro[i].title.toLowerCase().includes(value.toLowerCase())){
              
     table+=`
          <tr>
           <td>${i}</td>
           <td>${datapro[i].title}</td>
           <td>${datapro[i].price}</td>
           <td>${datapro[i].taxes}</td>
           <td>${datapro[i].ads}</td>
           <td>${datapro[i].discount}</td>
           <td>${datapro[i].total}</td>
           <td>${datapro[i].category}</td>
           <td><button onclick="update(${i})">update</button></td>
           <td><button onclick="deletedata(${i})">delete</button></td>
          
         </tr>
     `
            }
       }
      
    }
    else{
       
       for(let i=0;i<datapro.length;i++){
            if(datapro[i].category.includes(value.toLowerCase())){
              
     table+=`
          <tr>
           <td>${i}</td>
           <td>${datapro[i].title}</td>
           <td>${datapro[i].price}</td>
           <td>${datapro[i].taxes}</td>
           <td>${datapro[i].ads}</td>
           <td>${datapro[i].discount}</td>
           <td>${datapro[i].total}</td>
           <td>${datapro[i].category}</td>
           <td><button onclick="update(${i})">update</button></td>
           <td><button onclick="deletedata(${i})">delete</button></td>
          
         </tr>
     `
    }
  }
}

 document.getElementById('tbody').innerHTML=table;

 
}
 