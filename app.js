
//function savetoDB(data,success,failure){
  //  let internateSpeed=Math.floor(Math.random()*10)+1;
    //if(internateSpeed>4){
      //  success();
    //}else{
    //failure();
    //}
//};

//savetoDB("apna college",()=>{
  //console.log("success1:data was saved");
  //sa//vetoDB("hello world",()=>{
    // console.log("success2:data2 was saved");
     //savetoDB("om namah shivay",()=>{
     // console.log("success3:data3 was saved");
     //},()=>{
     // console.log("failure3:weak connection");
     //})
  //},()=>{
  //  console.log("failure2:weak connection");
  //})
//},()=>{
//console.log("failure1:weak connection");
//});
  
//function savetoDBPromise(data){
  //return new Promise((resolved,rejected)=>{
   // let internateSpeed =Math.floor(Math.random()*10)+1;
    //if(internateSpeed > 4){
     // resolved("data was saved");
    //}else{
    //  rejected("weak connection");
    //}
  //});
//}
// let request =savetoDBPromise("apna college")
 //request 
 //.then((result)=>{
  //console.log("promise resolved");
  //return savetoDBPromise("hello saku");
  //console.log(result);

  //})

  //.then((result)=>{
    //console.log("promise 2 wad resolved");
    //console.log(result);
 // })
 
 //.catch((error)=>{

 // console.log("promise rejected");
  // console.log(error)
 //});

 //savetoDBPromise();

 //async function great(){
  //return "hello";
// }
 //great()
 //.then(()=>{
 // console.log("promise was resolved");
  //conaole.log("result:",resuilt);
 //})
 //.catch(( err)=>{
  //console.log("promise was rejected");
 // console.log("result",err)
 //})

 //function getNum(){
  //return new Promise((resolved,rejected)=>{

    // setTimeout(()=>{ let num=Math.floor((Math.random)*10)+1;
//console.log(num);
  //  resolved();
    //},1000)
    
    
 // })
// }
 //async function demo(){
//await getNum();
 //getNum();
//await getNum();
//getNum();
// }

//let h1=document.querySelector("h1");

//function changecolor( color,delay){
 //return new Promise((resolved,rejected)=>{
  //setTimeout(()=>{
     //h1.style.color=color;
    //console.log(`change color to ${color}`);
  //  resolved("color changed !");
//},delay)
  //})
//}
//async function demo(){
 //await changecolor("red",1000);
  //await changecolor("blue",1000);
 //await  changecolor("pink",1000);
  //changecolor("yellow ",1000);

//}



let url="https://catfact.ninja/fact";


async function getfact(){
  let res=  await fetch (url);
  let data= await res.JSON();
  console.log(data);
 // let data= await res.JSON();
  c//onsole.log(data.fact);
}

async function getdata(){
  let res=await fetch(url); 
  let data=await res.json();
  console.log(res)

.then((data)=>{
console.log(data.fact)
})
}
