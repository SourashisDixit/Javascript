function a(){//function currying
    console.log("outside");
    return function b(){
        console.log("inside ");
        return function c(){
            console.log("inner");
            
        }
    
    
    }
    

}
a()()()