class parent {
    constructor(name){
        this.name=name;
        console.log("parent constroctor is called....",this.name)
    }
    hello(){
        console.log("hello.parent...");
    }
}

class child  extends parent{
    constructor(){
        super("zainab");
        super.hello();
        console.log("child constroctor is called");
    }
    world(){
    console.log("child...")
    }
};
let obj = new child()
obj.world();
// obj.hello();