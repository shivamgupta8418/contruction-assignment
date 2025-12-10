const SelectBox = ({ color, setColor }) => {
    return (
        <select className="dropdown" value={color} onChange={(e) => setColor(e.target.value)}>
            <option value="red">Red</option>
            <option value="blue">Blue</option>
            <option value="green">Green</option>
            <option value="yellow">Yellow</option>
        </select>
    )
}
export default SelectBox
