import { GroupConversation } from '../models/GroupConversation.js';

export const createGroup = async (req, res) => {
  try {
    const creatorId = req.id;
    const { name, participants } = req.body;

    if (!name || !participants || participants.length === 0) {
      return res.status(400).json({ msg: "Group name and at least one participant are required." });
    }

    if (!participants.includes(creatorId)) {
      participants.push(creatorId);
    }

    const group = await GroupConversation.create({
      name,
      participants,
      createdBy: creatorId,
      admins: [creatorId],  
      lastMessage: null     
    });

    res.status(201).json({ msg: "Group created successfully", group });

  } catch (error) {
    console.error("Error creating group:", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
