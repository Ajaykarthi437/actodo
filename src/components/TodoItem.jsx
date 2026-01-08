function TodoItem(props) {
    const { activityArr, setActivityArr, id, item, index } = props;

    function handleDelete(deleteid) {
        const temparr = activityArr.filter(item => item.id !== deleteid);
        setActivityArr(temparr);
    }

    return (
        <div className="flex justify-between">
            <p>{index + 1}. {item.activity}</p>
            
            <button
                className="text-red-500"
                onClick={() => handleDelete(id)}
            >
                Delete
            </button>
        </div>
    );
}

export default TodoItem