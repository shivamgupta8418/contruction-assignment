const Bars = ({ totalLines, itemsInLines, color }) => {
    return (
        <div className='bar-container' style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${itemsInLines},1fr)`,
            gap: '20px'
        }}>
            {
                Array(+totalLines).fill(0).map(e => {
                    return (
                        <div className='bar' style={{ background: color }}></div>
                    )
                })
            }

        </div>
    )
}
export default Bars
