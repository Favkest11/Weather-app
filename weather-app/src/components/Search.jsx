
function Search({typingCity, setTypingCity, onSearch, searchIcon }){
  return (
<form id="search-holder" onSubmit={(e)=>{e.preventDefault(); onSearch();}}>
      <div id="search-field">
      <img id="search-img"src={searchIcon} alt=""></img>
      <input id="search-input" type="text" aria-label="City" placeholder="Search for a place..."
     value={typingCity}
     onChange={(e=>setTypingCity(e.target.value))}
      
      ></input>
      </div>
    <button id="search-btn" type="submit">Search</button>
    </form>
    
)
}
export default Search