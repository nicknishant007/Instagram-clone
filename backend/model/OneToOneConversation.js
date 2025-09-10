import mongoose from 'mongoose';

const oneToOneSchema = new mongoose.Schema({
  participants: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  ],
  lastMessage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message'
  }
}, { timestamps: true });

export const OneToOneConversation = mongoose.model('OneToOneConversation', oneToOneSchema);
