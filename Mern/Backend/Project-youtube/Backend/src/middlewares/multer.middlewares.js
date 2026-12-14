import multer from "multer";

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "./public/temp")
    },
    filename: function (req, file, cb) {

        const uniqueSuffix = Date.now();

        cb(null, file.originalname + "-" + uniqueSuffix);
    
     // cb(null, file.originalname) // original name can be same of multiple file therefore overwritting chances 
    }
  })
  
export const upload = multer({ 
    storage, 
})