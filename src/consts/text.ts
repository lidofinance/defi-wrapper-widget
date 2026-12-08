export const DATA_UNAVAILABLE = 'N/A';

// Withdrawal queue finalization time shown on forms and success messages
export const WITHDRAWAL_WAITING_TIME = '7 days';
export const WITHDRAWAL_CLAIM_DESCRIPTION = `You can claim your funds after the withdrawal process finished. Waiting time is approximately ${WITHDRAWAL_WAITING_TIME}.`;
export const WITHDRAWAL_REQUEST_SUCCESS_DESCRIPTION = `Request for withdrawal has been sent. ${WITHDRAWAL_CLAIM_DESCRIPTION}`;

// Lido Earn (Mellow) exit stage, before the withdrawal can be processed into the queue
export const EARN_EXIT_WAITING_TIME = '5 days';
export const EARN_EXIT_SUCCESS_DESCRIPTION = `Lido Earn ETH will be withdrawing the requested amount for up to ${EARN_EXIT_WAITING_TIME}. After that you will be able to process your withdrawal further.`;
