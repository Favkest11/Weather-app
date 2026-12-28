
function Search({typingCity, setTypingCity, onSearch, searchIcon }){
  return (
<form id="search-holder" onSubmit={(e)=>{e.preventDefault(); onSearch();}}>
      <img id="search-img"src={searchIcon} alt=""></img>
      <input id="search-input" type="text" aria-label="City" placeholder="Search for a place..."
     value={typingCity}
     onChange={(e=>setTypingCity(e.target.value))}
      
      ></input>
    <button id="search-btn" type="submit">Search</button>
    </form>
    
)
}
export default Search