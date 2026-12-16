export default function ClearableSearch({value,onChange,onClear,...props}){
  return <span className="clearable-search-wrap">
    <input {...props} type="search" value={value} onChange={onChange}/>
    {!!value&&<button type="button" className="clearable-search-button" aria-label="Clear search" onClick={onClear}>×</button>}
  </span>;
}
