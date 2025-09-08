// Audio utility using play-sound
const player = require('play-sound')();
import path from 'path';

export function playAudio(file: string) {
    const audioPath = path.join(__dirname, '../sounds', file);
    player.play(audioPath, function(err: any){
        if (err) console.error('Error playing audio:', err);
    });
}
