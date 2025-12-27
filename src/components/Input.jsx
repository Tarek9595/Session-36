export default function Input(props) {
  return (
    <fieldset className="fieldset">
      <legend className="fieldset-legend">What is your amount?</legend>
      <input
        ref={props.crrAmount}
        type="text"
        className="input"
        placeholder="Type here"
      />
    </fieldset>
  );
}
