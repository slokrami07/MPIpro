import mongoose from 'mongoose';

const ticketWalletSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true, index: true },
  tickets: { type: Number, required: true, min: 0 },
  wonAt: { type: Date, default: Date.now },
  viewedAt: { type: Date, default: null },
  claimUrl: { type: String, required: true },
  gameSessionId: { type: String, default: null }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

ticketWalletSchema.virtual('isViewed').get(function() {
  return !!this.viewedAt;
});

const TicketWallet = mongoose.model('TicketWallet', ticketWalletSchema);

export default TicketWallet;
