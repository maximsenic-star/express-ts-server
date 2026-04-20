// function repo(){
//   console.log("Repo");
// }

// function service(){
//   try{
//   console.log("Service");
//   if(Math.random() > 0.5){
//     throw Error("Service Error")
//   }
//   }catch(err){
//     console.log("err")
//     }
//   repo();
// }

// function controller(){
//   console.log("Controller");
//   service();
// }

// function finish(){
//   console.log("FINISH");
// }

// controller();
// finish();

function repo(){
  console.log("Repo");
}

function service(){  
  console.log("Service");
  if(Math.random() > 0.5){
    throw Error("Service Error") 
  }
  repo();
}

function controller(){
  console.log("Controller");
  try{
  service();
  }
  catch(err){
    console.log(err);
  }
}

function finish(){
  console.log("FINISH");
}

controller();
finish();

