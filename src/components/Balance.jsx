export default function Balance(props) {
  return (
    <div className="card card-border bg-base-100 w-96">
      <div className="card-body">
        <h2 className="card-title">Current Balance</h2>
        <p className="text-3xl">{props.crrBalance} EGP</p>
        <div className="card-actions justify-end">{props.children}</div>
      </div>
    </div>
  );
}
