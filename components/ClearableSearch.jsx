import {useRef} from 'react';

export default function ClearableSearch({value,onChange,onClear,inputRef,...props}){
  const input=useRef(null);
  const setInputRef=node=>{input.current=node;if(typeof inputRef==='function')inputRef(node);else if(inputRef)inputRef.current=node;};
  return <span className="clearable-search-wrap">
    <input {...props} ref={setInputRef} type="search" value={value} onChange={onChange}/>
    {!!value&&<button type="button" className="clearable-search-button" aria-label="Clear search" onClick={()=>{onClear();input.current?.focus();}}>×</button>}
  </span>;
}
