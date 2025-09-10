import {Message} from "../model/message.model.js"
import { GroupConversation } from "../model/GroupConversation.model.js";
import { OneToOneConversation } from "../model/OneToOneConversation.js";


export const sendMessage = async (req, res) => {
  try {
    const senderId = req.id;
    const { content, receiverId, groupId } = req.body;
     if (!content || content.trim() === "") {
      return res.status(400).json({ msg: "Message content cannot be empty." });
    }

    let message;
    const io = req.app.get("io");

    //Group Chat Case
    if (groupId) {
      const group = await GroupConversation.findById(groupId);
      if (!group) return res.status(404).json({ msg: "Group not found" });

      if (!group.participants.includes(senderId)) {
        return res.status(403).json({ msg: "You are not part of this group" });
      }

      message = await Message.create({
        sender: senderId,
        content,
        groupConversation: groupId
      });

      group.lastMessage = message._id;
      await group.save();

        // Emit to all group participants
      group.participants.forEach((user) => {
        io.to(user._id.toString()).emit("newMessage", {
          message,
          chatType: "group",
          chatId: groupId
        });
      });
    }

    // One-to-One Chat Case
    else if (receiverId) {
      let conversation = await OneToOneConversation.findOne({
        participants: { $all: [senderId, receiverId] }
      });

      if (!conversation) {
        conversation = await OneToOneConversation.create({
          participants: [senderId, receiverId]
        });
      }

      message = await Message.create({
        sender: senderId,
        content,
        oneToOneConversation: conversation._id
      });

      conversation.lastMessage = message._id;
      await conversation.save();

       // Emit to both sender and receiver
      io.to(receiverId).emit("newMessage", {
        message,
        chatType: "oneToOne",
        chatId: conversation._id
      });

      io.to(senderId).emit("newMessage", {
        message,
        chatType: "oneToOne",
        chatId: conversation._id
      });
    }
    

    // Invalid Case
    else {
      return res.status(400).json({ msg: "Either receiverId or groupId must be provided." });
    }

    res.status(201).json({ msg: "Message sent", message });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal server error" });
  }
};

//GET MESSAGE
export const getMessages = async (req, res) => {
  try {
    const { conversationId, chatType } = req.params;

    if (!conversationId || !chatType) {
      return res.status(400).json({ message: "conversationId and chatType are required." });
    }

    let messages;

    if (chatType === "one-to-one") {
      const conversation = await OneToOneConversation.findById(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: "One-to-one conversation not found." });
      }

      messages = await Message.find({ oneToOneConversation: conversationId })
        .populate("sender", "username, profilepic")
        .populate("seenBy", "username")
        .sort({ createdAt: 1 });

    } else if (chatType === "group") {
      const conversation = await GroupConversation.findById(conversationId);
      if (!conversation) {
        return res.status(404).json({ message: "Group conversation not found." });
      }

      messages = await Message.find({ groupConversation: conversationId })
        .populate("sender", "username ,profilepic")
        .populate("seenBy", "username")
        .sort({ createdAt: 1 });

    } else {
      return res.status(400).json({ message: "Invalid chat type." });
    }

    res.status(200).json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ message: "Server error." });
  }
};



//MARK SEEN
export const markMessageAsSeen = async (req, res) => {
  try {
    const { messageId } = req.body;
    const userId = req.id;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ msg: "Message not found" });
    }

    if (!message.seenBy.includes(userId)) {
      message.seenBy.push(userId);
      await message.save();
    }

    res.status(200).json({ msg: "Message marked as seen" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal Server Error" });
  }
};

//DELETE FEATURE 
export const deleteMessage = async (req, res) => {
  try {
    const userId = req.id;
    const { messageId } = req.params;

    const message = await Message.findById(messageId);
    if (!message) return res.status(404).json({ msg: "Message not found" });

    if (message.sender.toString() !== userId.toString()) {
      return res.status(403).json({ msg: "You can only delete your own messages" });
    }

    await message.deleteOne();
    res.status(200).json({ msg: "Message deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal Server Error" });
  }
};

//ALL CONVERSATION
export const getAllConversations = async (req, res) => {
  try {
    const userId = req.id;

    const oneToOne = await OneToOneConversation.find({ participants: userId })
      .populate("participants", "username , profilepic")
      .populate("lastMessage");

    const groups = await GroupConversation.find({ participants: userId })
      .populate("name participants admins", "username , profilepic")
      .populate("lastMessage");

    res.status(200).json({ oneToOne, groups });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Internal Server Error" });
  }
};





