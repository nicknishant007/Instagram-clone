import express from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated.js';
import upload from '../middlewares/multer.js';
import { deleteMessage, getAllConversations, getMessages, markMessageAsSeen, sendMessage } from '../controller/message.controller.js';

const messagerouter=express.Router();

messagerouter.route('/send/:id').post(isAuthenticated,sendMessage);
messagerouter.route('/:chatType/:conversationId').get(isAuthenticated,getMessages);
messagerouter.route('/seen').put(isAuthenticated,markMessageAsSeen);
messagerouter.route('/:messageId').delete(isAuthenticated,deleteMessage);
messagerouter.route('/getallconversations').get(isAuthenticated,getAllConversations)

export default messagerouter;