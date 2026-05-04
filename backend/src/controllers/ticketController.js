import TicketWallet from '../models/TicketWallet.js';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const claimTickets = async (req, res) => {
  try {
    const { token } = req.params;

    if (!UUID_REGEX.test(token)) {
      return res.status(404).json({
        success: false,
        error: "Ticket not found. This QR code may be invalid."
      });
    }

    const wallet = await TicketWallet.findOne({ token });

    if (!wallet) {
      return res.status(404).json({
        success: false,
        error: "Ticket not found. This QR code may be invalid."
      });
    }

    return res.json({
      success: true,
      tickets: wallet.tickets,
      wonAt: wallet.wonAt,
      isViewed: wallet.isViewed,
      claimUrl: wallet.claimUrl,
      token: wallet.token
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const markViewed = async (req, res) => {
  try {
    const { token } = req.params;
    
    const wallet = await TicketWallet.findOne({ token });
    
    if (!wallet) {
      return res.status(404).json({
        success: false,
        error: "Wallet not found"
      });
    }

    if (!wallet.viewedAt) {
      wallet.viewedAt = new Date();
      await wallet.save();
    }

    return res.json({ success: true });

  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
