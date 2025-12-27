export default function Transactions(props) {
  return (
    <div className="overflow-x-auto w-3/4">
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Current Balance</th>
            <th>Amount</th>
            <th>Opration</th>
            <th>Final Balance</th>
          </tr>
        </thead>
        <tbody>
          {props.transList.map((el, index) => {
            return (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{el.currentBalance}</td>
                <td>{el.amount}</td>
                <td>{el.operation}</td>
                <td>{el.finalBalance}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
