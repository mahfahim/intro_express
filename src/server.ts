import mydb from "./app/db/mydb" ;
import app from "./app";
import config from "./app/config/index";



const startServer = async() => {
    try{
        await mydb();
        
        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);   
        });
    }catch(error: any){
        console.log(error);
    }
}

startServer();

