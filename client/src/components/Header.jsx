function Header({title, subtitle, count}){
    return (
        <header className="header">
            <h1 className="x">TOP: {title}</h1>
            <h2>{subtitle} / Currently enrolled students: {count}</h2>
        </header>
    );
}

export default Header;