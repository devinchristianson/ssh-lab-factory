import { ArrowPathIcon,ForwardIcon,TrashIcon } from '@heroicons/react/24/solid';
import { usePlayerStore } from '../store';

function ToolBar() {
    const store = usePlayerStore()
    return <div className="bg-gray-900 flex flex-row items-center justify-between gap-2 px-2 shrink">
    <div className="flex flex-row p-2 gap-2">
      <ForwardIcon onClick={store.toggleFastForward} className={`h-6 w-6 cursor-pointer ${(store.fastforward ? 'text-blue-500' : 'text-gray-500')}`}/>
      <ArrowPathIcon onClick={store.resetPlayers} className="h-6 w-6 cursor-pointer text-blue-500"/>
      <TrashIcon onClick={store.toggleIncludeExited} className={`h-6 w-6 cursor-pointer ${(store.includeExited ? 'text-blue-500' : 'text-gray-500')}`}/>
    </div>
</div>
}

export default ToolBar;