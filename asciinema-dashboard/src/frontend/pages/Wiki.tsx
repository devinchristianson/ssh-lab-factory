import { useEffect, useState } from "react";
import {useParams} from "react-router-dom"
import Markdown from "../components/Markdown";

function titleCase(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

function convertIdentifierToURL(crumb: string, index: number, array: string[]): JSX.Element {
  if (index == array.length - 1) {
    if (crumb.endsWith('.md')) {
      return <a href={`/wiki/${array.join('/')}`}>{titleCase(crumb.replace('.md', ''))}</a>
    } else {
      return <a href={`/wiki/${array.join('/')}/index.md`}>{titleCase(crumb)}</a>
    }
  } else {
    return <a href={`/wiki/${array.slice(0, index+1).join('/')}/index.md`}>{titleCase(crumb)}</a>
  }
}

function Wiki() {
  const params = useParams()
  const identifier = params['*']
  const [isError, setError] = useState<boolean>(false)
  const [src, setSrc] = useState("")
  useEffect(() => {
    if (identifier) {
      console.log(identifier);
      fetch(`/markdown/${identifier}`)
      .then((resp) => {
        if (resp.ok) {
          return resp.text()
        } else {
          setError(true)
        }
      })
      .then((text) => {
        setSrc(text ?? '')
      })
      .catch(() => {
        setError(true)
      })
    }
  }, [identifier])
  if (isError) {
    <div>Oops!</div>
  }
  return (
    <div className="min-h-full flex flex-col w-full">
      <div className="bg-gray-900 flex flex-row justify-start gap-2 px-2 shrink text-white">
        <a href="/wiki/index.md">Wiki</a>  &gt;  {identifier?.replace(/index.md$/, '').split('/').filter(s=>s).map(convertIdentifierToURL).map((item, index)=>[index > 0 && '  > ', item ])}
      </div>
      <Markdown src={src}/>
    </div>
  );
}

export default Wiki;