import Session from './Session';
import { Link } from 'react-router-dom';

function SideBar() {
    return <div className="bg-gray-900 flex flex-col items-center justify-between gap-2 px-2 shrink">
    <div className="flex flex-col p-2 gap-2 text-white">
      <Link to="/">
        Home
      </Link>
      <Link to="/intro">
        About
      </Link>
      <Link to="/wiki/index.md">
        Wiki
      </Link>
    </div>
    <Session/>
</div>
}

export default SideBar;