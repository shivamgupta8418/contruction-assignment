const TotalLinesSelectBox = ({ totalLines, setTotalLines }) => {
    return (
        <div class="input-field">
            <label for="total-items">Total Lines</label>
            <input id="total-items" min="1" class="textfield" type="number" value={totalLines} onChange={(e) => setTotalLines(e.target.value)} />
        </div>
    )
}
export default TotalLinesSelectBox
