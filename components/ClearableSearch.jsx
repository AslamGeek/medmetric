import {useRef} from 'react';

export default function ClearableSearch({value,onChange,onClear,...props}){
  const input=useRef(null);
  return <span className="clearable-search-wrap">
    <input {...props} ref={input} type="search" value={value} onChange={onChange}/>
    {!!value&&<button type="button" className="clearable-search-button" aria-label="Clear search" onClick={()=>{onClear();input.current?.focus();}}>×</button>}
  </span>;
}
