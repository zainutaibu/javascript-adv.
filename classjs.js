class car {
    constructor( brand){
        console.log("constructor is called.....")
         this.brand=brand;
       console.log("brand is",this.brand);
    // }
    }
    start(){
        console.log("start...");
    }
    stop()
    {
    console.log("stop...");
    }
    // setBrand(brand){
    //    this.brand=brand;
    //    console.log("brand is",this.brand);
    // }
};

// let fort = new car ();
// fort.start();
// fort.stop();
let lexux = new car("LEXUS");
// lexux.setBrand("LEXUX");
// lexus.stop();