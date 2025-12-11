const express=require('express');
const TaskController=require('../controllers/TasKController');

const router=express.Router();

router.get('/tasks',TaskController.option);
router.get('/create',TaskController.create);
router.get('/create',TaskController.store);
router.get('/tasks/delete',TaskController.destroy);
router.get('/tasks/edit/:id',TaskController,TaskController.edit);
router.get('/tasks/edit/:id',TaskController,TaskController.update);

module.exports=router;