const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema({
    fromUserId: {
        type: mongoose.Schema.ObjectId,
        required: true,
    },
    toUserId: {
        type: mongoose.Schema.ObjectId,
        required: true,
    },
    status: {
        type: String,
        required: true,
        enum: {
            values:["ignore", "interested", "accepted", "rejected"],
            message: `{VALUE} is incorrect status type`
        }
    }
},
{timestamps: true}
);

connectionRequestSchema.pre("save", function () {
  const connectionRequest = this;
  // Check if the fromUserId is same as toUserId
  if (connectionRequest.fromUserId.equals(connectionRequest.toUserId)) {
    throw new Error("Cannot send connection request to yourself!");
  }
});

module.exports = mongoose.model("ConnectionRequest", connectionRequestSchema);