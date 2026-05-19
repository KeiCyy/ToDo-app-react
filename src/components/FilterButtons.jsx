
//function to filter task states
function FilterButtons({ filter, setFilter }) {
    return (
        <div className="filters">
            <button onClick={ () => setFilter("all") } disabled={ filter === "all"}>
                Todas
            </button>

            <button onClick={ () => setFilter("active") } disabled={ filter ==="active" }>
                Pendientes
            </button>

            <button onClick={ () => setFilter("completed") } disabled={ filter === "completed" }>
                Completadas
            </button>
        </div>
    );
}

export default FilterButtons;