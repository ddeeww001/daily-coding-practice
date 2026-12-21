const userObj = {
    name: "Dew",
    age: 20,
    isStudent:true
}

export function getUserData(){
    console.log("My name:"+userObj.name +" Age:"+userObj.age+" Student"+userObj.isStudent);
    console.log(typeof(userObj.name)+"|"+typeof(userObj.age)+"|"+typeof(userObj.isStudent) );
}


getUserData();