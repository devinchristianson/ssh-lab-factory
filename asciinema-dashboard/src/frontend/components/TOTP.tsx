import * as React from "react";
import { ClipboardDocumentIcon } from '@heroicons/react/24/solid';
import { trpc } from "../utils";
import Popper from "./Popover";


function TOTP() {
  const { data, refetch } = trpc.getTotp.useQuery();
  const animation = React.useRef<SVGAnimateElement>(null);
  React.useEffect(() => {
    if (data) {
      const timeUntilExpiry = (data.expires - Date.now());
      animation.current?.setAttribute('dur', (Math.max(timeUntilExpiry ?? 0, 0) / 1000).toString());
      animation.current?.beginElement(); // play the animation
      setTimeout(refetch, timeUntilExpiry); // fetch new totp when this one expires
    }
  }, [data])
  const copyTotp = async () => {
    if (data) {
      await navigator.clipboard.writeText(data.otp)
    }
  }
  return (
    <div className="flex flex-row gap-2 grow">
      <Popper content="Log Out">
        <ClipboardDocumentIcon onClick={copyTotp} className="h-6 w-6 text-blue-500 cursor-pointer" />
      </Popper>
      <svg className="h-6 w-6 text-blue-500" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
        version="1.1" viewBox="30 30 140 140" preserveAspectRatio="none">
        <circle cx="100" cy="100" r="50" fill="none" stroke="currentColor" strokeWidth="25" strokeDasharray="315,20000"
          transform="rotate(-90,100,100)" strokeLinecap="round">
          <animate ref={animation} repeatCount={1} restart="always" attributeName="stroke-dasharray"
            values="315,20000;0,20000" dur="1"/>
        </circle>
      </svg>
    </div>
  );
}

export default TOTP;