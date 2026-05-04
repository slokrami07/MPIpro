import TicketWallet from '../models/TicketWallet.js';
import { generateToken, buildClaimUrl } from '../utils/tokenUtils.js';

export const finishGame = async (req, res) => {
  try {
    const { ticketsWon, gameSessionId } = req.body;
    const tickets = parseInt(ticketsWon);

    if (isNaN(tickets) || tickets < 0 || tickets > 9999) {
      return res.status(400).json({
        success: false,
        error: "Invalid ticket count"
      });
    }

    const token = generateToken();
    const claimUrl = buildClaimUrl(token, process.env.BASE_URL || 'http://localhost:5173');

    const wallet = new TicketWallet({
      token,
      tickets,
      claimUrl,
      gameSessionId
    });

    await wallet.save();

    return res.status(201).json({
      success: true,
      token,
      claimUrl,
      ticketsWon: tickets,
      message: "Scan the QR code to claim your tickets"
    });

  } catch (error) {
    console.error('FinishGame Error:', error);
    return res.status(500).json({
      success: false,
      error: "Failed to generate ticket QR"
    });
  }
};
