const ItemsInLine = ({ itemsInLines, setItemsInLine }) => {
    return (
        <div className="input-field">
            <label for="items-in-line">Items in Line</label>
            <input id="items-in-line" min="1" class="textfield" type="number" value={itemsInLines} onChange={(e) => setItemsInLine(e.target.value)} />
        </div>
    )
}
export default ItemsInLine;
