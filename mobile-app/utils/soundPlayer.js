import { Audio } from "expo-av";

let soundObj = null;

export const playAlarm = async () => {
  try {
    if (soundObj) {
      await soundObj.unloadAsync();
      soundObj = null;
    }
    const { sound } = await Audio.Sound.createAsync(require("../assets/alarm.mp3"));
    soundObj = sound;
    await sound.playAsync();
  } catch (err) {
    console.warn("Sound play error", err);
  }
};

export const stopAlarm = async () => {
  try {
    if (soundObj) {
      await soundObj.stopAsync();
      await soundObj.unloadAsync();
      soundObj = null;
    }
  } catch (err) {
    console.warn("Sound stop error", err);
  }
};
