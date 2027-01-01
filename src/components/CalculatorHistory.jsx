
function CalculatorHistory({ history }) {
  return (
    <div className="history">
      <h2>ประวัติการคำนวณ</h2>

      {history.length === 0 ? (
        <p>ยังไม่มีประวัติการคำนวณ</p>
      ) : (
        <ul>
          {history.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CalculatorHistory;
