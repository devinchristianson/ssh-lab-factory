
import * as AsciinemaPlayer from 'asciinema-player';
import { usePlayerStore } from '../store'
import { useEffect, useRef, useState } from 'react';
function Player({ logId }: { logId: string }) {
  const store = usePlayerStore();
  const playerDiv = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<any>()
  useEffect(()=>{
    const unsubscribe = usePlayerStore.subscribe(
      (state) => state.resetCounter,
      ()=>{
        if (player) {
          player.dispose();
        }
        setPlayer(
          AsciinemaPlayer.create(
            store.getWebSocketLocation(logId),
            playerDiv.current,
            { cols: 81, rows: 20, fit: "both", logger: console, autoPlay: true, ...(store.fastforward ? {idleTimeLimit: 1} : {})}
          )
        );
      },
      {
        fireImmediately: true
      }
    )
    return () => {
      unsubscribe();
      player.dispose();
    }
  }, [])
  return <div ref={playerDiv}></div>
}

export default Player;