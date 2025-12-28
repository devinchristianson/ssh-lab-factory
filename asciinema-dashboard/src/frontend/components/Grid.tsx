import Player from "./Player";
import { serverMessageSchema, type clientMessage } from "../../types";
import { extractPlayerValues, usePlayerStore } from "../store";
import { useEffect, useState } from "react";
import ToolBar from "./ToolBar";
function Grid() {
  const [streams, setStreams] = useState<string[]>([]) 
  const store = usePlayerStore();
  useEffect(() => {
    const ws = new WebSocket(store.getWebSocketLocation());
    ws.onopen = () => {
      ws.send(JSON.stringify({
        action: "start",
        options: extractPlayerValues(store)
      } as clientMessage));
      usePlayerStore.subscribe((state)=>{
        ws.send(JSON.stringify({
          action: "update",
          options: extractPlayerValues(state)
        } as clientMessage));
      })
    }
    ws.onmessage = (e) => {
      const msg = serverMessageSchema.parse(JSON.parse(e.data));
      switch (msg.action) {
        case "start":
          setStreams(prev => prev.concat([msg.name]))
          break;
        case "end":
          setStreams(prev => {
            const index = prev.indexOf(msg.name);
            return [...prev.slice(0, index), ...prev.slice(index + 1)];
          });
          break;
      }
    }
    return () => ws.close()
  }, [])
  let columns = 'grid-cols-1';
  if (streams.length <= 4) {
    columns = 'grid-cols-2'
  } else {
    columns = 'grid-cols-4'
  }
  
  return (
    <div className="min-h-full flex flex-col w-full">
      <ToolBar/>
      <div className={`grid auto-rows-fr ${columns} w-full gap-4 p-4 grow basis-3/4`}>
      {streams.map((stream) => <Player logId={stream}/>)}
      </div>
    </div>
  );
}

export default Grid;