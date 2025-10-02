import expresss from "express";
import cors from "cors";
import sql from "./database.js";


const app = express();
app.use(express.json());
app.use(express.urlencoded({ extends : true}))
app.use(cors());
  
app.listen(3000, () => {
    console.log("running...");

});
k