
const express = require('express');
const userController = require('../controllers/user.controller');
const router = express.Router();

router.post("/user", userController.userCreateController)


router.get("/showuser",userController.showusercontrol)
// router.get("/showuser/:id",userController.showusercontrol)


router.put("/updateuser/:id",userController.updateusercontrol)
// router.put("/updateuser",userController.updateusercontrol)


// router.delete("/deleteuser",userController.deleteusercontrol)
router.delete("/deleteuser/:id",userController.deleteusercontrol)




module.exports = router;
