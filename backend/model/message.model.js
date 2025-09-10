import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  content: {
    type: String,
    required: true
  },
  oneToOneConversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'OneToOneConversation'
  },
  groupConversation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GroupConversation'
  },
    seenBy: [ 
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  ]

}, { timestamps: true });

export const Message = mongoose.model('Message', messageSchema);
