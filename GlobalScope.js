// var city; // global scope

if(true){
    var username; //not a global scope, its block scope as its defined within {}
}


function f1() //global scope function
{
    function f2() // block scope function, not a global one
    {
        //this will be block level - function scope
    }
}


function f3() //global scope function
{
    if(true){
        if(true){
            var city = "Hyd";
            let name = "something";
        }
    }

    console.log(city);
        console.log(name);
        
}
f3()