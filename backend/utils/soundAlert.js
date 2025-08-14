/**
 * soundAlert.js
 * NOTE: Server cannot reliably play alarm sounds on a user's device.
 * This file is a placeholder if you ever want the server to send a push request to a device
 * which then causes the device to play a sound.
 *
 * Keep it for completeness but it will not be used by the mobile app directly.
 */

export const triggerServerSideSound = async (userId, message) => {
  // e.g. integrate with push service to send data payload that triggers sound on the client
  console.log(`(placeholder) would trigger sound for user ${userId} with message ${message}`);
};
