const fun1 =()=>{
    console.log("I am a fun function")
}

const CallFunctionAfterGreet=(thefunction)=>{
    console.log("Good Morning")
    thefunction()
}

CallFunctionAfterGreet(fun1)